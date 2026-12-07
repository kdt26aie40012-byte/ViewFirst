// 記録の保存（この端末の localStorage に保存する）
// ログインと端末間の同期は今後追加する予定。
var Store = (function () {
  var KEY = 'viewfirst.profile';
  // 旧アプリ名（Zekkei）のときに保存した記録も引き継ぐ
  var OLD_KEYS = ['zekkei.profile'];
  var profile = load();

  function defaults() {
    return { lang: null, browse: 'season', category: 'all', inSeasonOnly: false, party: { adults: 2, children: 0 }, diet: [], allergies: [], trips: [] };
  }

  function load() {
    var p = defaults();
    try {
      var raw = localStorage.getItem(KEY);
      for (var i = 0; !raw && i < OLD_KEYS.length; i++) raw = localStorage.getItem(OLD_KEYS[i]);
      if (raw) assign(p, JSON.parse(raw));
      else p.lang = localStorage.getItem('zekkei.lang'); // 最初期のバージョンの言語設定を引き継ぐ
    } catch (e) { /* 読めなければ初期値 */ }
    return p;
  }

  function assign(target, src) {
    Object.keys(src || {}).forEach(function (k) { if (src[k] !== undefined && src[k] !== null) target[k] = src[k]; });
    return target;
  }

  function persist() {
    try { localStorage.setItem(KEY, JSON.stringify(profile)); } catch (e) { /* 保存できなくても動作は続ける */ }
  }

  return {
    get: function () { return profile; },
    update: function (fn) { fn(profile); persist(); }
  };
})();
