import type * as NotificationsModule from 'expo-notifications';
import { Platform } from 'react-native';

import type { DailyNotification, PushClient } from './PushClient';

/**
 * 데이터 계층: PushClient의 expo-notifications 구현. (#15, #17)
 * 서버를 거치지 않는 기기 로컬 알림만 쓴다. 푸시 토큰은 받지 않는다.
 *
 * 안드로이드 Expo Go(SDK 53 이후)에 맞춘 두 가지:
 * - expo-notifications를 파일 맨 위에서 import하지 않고 처음 쓸 때 불러온다.
 *   원격 푸시 부품(ExpoTopicSubscriptionModule)이 없어 맨 위에서 불러오면 앱이 켜지자마자 멈출 수 있다.
 *   불러오지 못하면 알림 기능만 꺼지고 앱은 그대로 동작한다.
 * - 알림 채널 만들기가 거부되면(NullPointerException) 채널 없이 기본 채널로 예약한다.
 */

type Notifications = typeof NotificationsModule;

/** 안드로이드 알림 채널 (설정 → 알림에 이 이름으로 보인다) */
const CHANNEL_ID = 'reminders';

/** 이 환경에서 알림을 쓸 수 없을 때 화면에 보여줄 문구 */
export const NOTIFICATIONS_UNAVAILABLE =
  '이 환경에서는 알림을 쓸 수 없어요. 안드로이드 Expo Go는 알림 기능이 제한돼요 (개발 빌드나 설치한 앱에서는 동작해요)';

let loaded: Notifications | null | undefined;

/** expo-notifications를 처음 쓸 때 한 번만 불러온다. 쓸 수 없는 환경이면 null */
function loadNotifications(): Notifications | null {
  if (loaded !== undefined) return loaded;
  try {
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const mod = require('expo-notifications') as Notifications;
    // 앱을 켜 둔 상태에서도 알림이 화면 위에 뜨게 한다
    mod.setNotificationHandler({
      handleNotification: async () => ({
        shouldShowBanner: true,
        shouldShowList: true,
        shouldPlaySound: false,
        shouldSetBadge: false,
      }),
    });
    loaded = mod;
  } catch (e) {
    console.warn('[알림] expo-notifications를 불러오지 못해 알림 기능을 끕니다', e);
    loaded = null;
  }
  return loaded;
}

export class ExpoPushClient implements PushClient {
  private channelReady: Promise<string | undefined> | null = null;

  private require(): Notifications {
    const n = loadNotifications();
    if (!n) throw new Error(NOTIFICATIONS_UNAVAILABLE);
    return n;
  }

  /**
   * 안드로이드 알림 채널을 한 번 만든다. 만든 채널 id를 돌려준다.
   * 실패하면 경고만 남기고 undefined(기본 채널)를 돌려준다. 알림 예약은 막지 않는다.
   */
  private ensureChannel(n: Notifications): Promise<string | undefined> {
    if (Platform.OS !== 'android') return Promise.resolve(undefined);
    this.channelReady ??= n
      .setNotificationChannelAsync(CHANNEL_ID, {
        name: '물주기 알림',
        importance: n.AndroidImportance.DEFAULT,
      })
      .then(() => CHANNEL_ID)
      .catch((e) => {
        console.warn('[알림] 알림 채널을 만들지 못해 기본 채널을 씁니다', e);
        return undefined;
      });
    return this.channelReady;
  }

  async hasPermission(): Promise<boolean> {
    const n = loadNotifications();
    if (!n) return false;
    return (await n.getPermissionsAsync()).granted;
  }

  /** 쓸 수 없는 환경이면 "권한이 꺼져 있다"는 오해가 없도록 이유를 담은 오류를 던진다 */
  async requestPermission(): Promise<boolean> {
    const n = this.require();
    await this.ensureChannel(n);
    const current = await n.getPermissionsAsync();
    if (current.granted) return true;
    const asked = await n.requestPermissionsAsync();
    return asked.granted;
  }

  async scheduleDaily({ id, hour, minute, title, body }: DailyNotification): Promise<void> {
    const n = this.require();
    const channelId = await this.ensureChannel(n);
    await n.cancelScheduledNotificationAsync(id);
    await n.scheduleNotificationAsync({
      identifier: id,
      content: { title, body },
      trigger: {
        type: n.SchedulableTriggerInputTypes.DAILY,
        hour,
        minute,
        ...(channelId ? { channelId } : {}),
      },
    });
  }

  async scheduleOnce(id: string, at: Date, title: string, body: string): Promise<void> {
    const n = this.require();
    const channelId = await this.ensureChannel(n);
    await n.cancelScheduledNotificationAsync(id);
    await n.scheduleNotificationAsync({
      identifier: id,
      content: { title, body },
      trigger: {
        type: n.SchedulableTriggerInputTypes.DATE,
        date: at,
        ...(channelId ? { channelId } : {}),
      },
    });
  }

  /** 쓸 수 없는 환경이면 지울 것도 없으니 아무것도 하지 않는다 */
  async cancel(id: string): Promise<void> {
    const n = loadNotifications();
    if (!n) return;
    await n.cancelScheduledNotificationAsync(id);
  }
}
