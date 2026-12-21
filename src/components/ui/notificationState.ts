/**
 * notificationState.ts — حالة زر الإشعارات المشتركة بين زر الهيدر وسطر التوضيح
 * بدون أي عنصر عائم: كل حاجة بتترسم جوه تدفق الصفحة
 */

export type NotificationUiState = {
  visible: boolean
  done: boolean
  denied: boolean
  loading: boolean
}

let state: NotificationUiState = {
  visible: false,
  done: false,
  denied: false,
  loading: false,
}

const listeners = new Set<() => void>()

export function getNotificationUiState() {
  return state
}

export function setNotificationUiState(patch: Partial<NotificationUiState>) {
  state = { ...state, ...patch }
  listeners.forEach((fn) => fn())
}

export function subscribeNotificationUiState(fn: () => void) {
  listeners.add(fn)
  return () => {
    listeners.delete(fn)
  }
}
