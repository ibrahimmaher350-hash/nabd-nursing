/* Firebase Cloud Messaging service worker — نبض للتمريض المنزلي */
/* eslint-disable no-undef */
importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js')
importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging-compat.js')

firebase.initializeApp({
  apiKey: 'AIzaSyD3XN1VeAx4L-lkj8htflTQ_aS_VX_SFCQ',
  authDomain: 'nabd-nursing-app.firebaseapp.com',
  projectId: 'nabd-nursing-app',
  storageBucket: 'nabd-nursing-app.firebasestorage.app',
  messagingSenderId: '794678680213',
  appId: '1:794678680213:web:c4f00a770e56b7035e199c',
})

var messaging = firebase.messaging()

messaging.onBackgroundMessage(function (payload) {
  var n = (payload && payload.notification) || {}
  var title = n.title || 'نبض للتمريض المنزلي'
  var body = n.body || ''
  var data = (payload && payload.data) || {}
  var url = data.bookingId ? '/booking?id=' + data.bookingId : '/'

  return self.registration.showNotification(title, {
    body: body,
    icon: '/icons/icon-192.png',
    badge: '/icons/icon-72.png',
    dir: 'rtl',
    lang: 'ar-EG',
    data: { url: url, bookingId: data.bookingId || '' },
  })
})

self.addEventListener('notificationclick', function (event) {
  event.notification.close()
  var url = (event.notification.data && event.notification.data.url) || '/'
  event.waitUntil(
    clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function (list) {
      for (var i = 0; i < list.length; i++) {
        if (list[i].url.indexOf(self.location.origin) === 0) {
          list[i].focus()
          return list[i].navigate(url)
        }
      }
      return clients.openWindow(url)
    })
  )
})
