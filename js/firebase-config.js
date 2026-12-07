// Firebase の設定（Googleログインと記録の同期に使う）
// Firebase コンソール > プロジェクトの設定 > マイアプリ（ウェブ）の値を貼り付ける。
// null のままならログインは無効になり、記録はこの端末（localStorage）にだけ保存される。
// 手順は README.md の「ログインの設定」を参照。
var FIREBASE_CONFIG = null;
/* 例:
var FIREBASE_CONFIG = {
  apiKey: '...',
  authDomain: 'your-project.firebaseapp.com',
  projectId: 'your-project',
  appId: '...'
};
*/
