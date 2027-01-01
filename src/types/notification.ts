export type NotificationType = 'offer' | 'news'
export interface NabNotification {
  type: NotificationType
  title: string
  body: string
  url?: string
}
