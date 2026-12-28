// 先最简化配置service worker
console.log('pwa进程启动...');

self.addEventListener('install', event => {
  console.log('install', event);
})
self.addEventListener('activate', event => {
  console.log('activate', event);
})
self.addEventListener('fetch', event => {
  // console.log('fetch', event);
})

// #region 消息通知回调
// // 点击事件
// self.addEventListener('notificationclick', event => {
//   const notification = event.notification;
//   console.log('notification', notification);
//   const data = notification.data; // 获取传递的data
//   // 示例：根据类型处理不同逻辑
//   if (data.id === '1') {
//     console.log('id为1的通知被点击了！');
//     clients.openWindow('appointment')
//   }

//   notification.close(); // 关闭通知
// });

// // 关闭事件
// self.addEventListener('notificationclose', event => {
//   const data = event.notification.data;
//   console.log('event',event);
//   if (data.id === '1') {
//     console.log('id为1的通知被关闭了！');
//     clients.openWindow('appointment')
//   }
// });
// #endregion  消息通知回调