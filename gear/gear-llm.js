// 装備AI の説明文 — 見る人のブラウザの中でローカルLLM（wllama = llama.cpp のブラウザ版）を動かす
// ・入力した内容はどこにも送らない。モデルは Hugging Face から初回だけダウンロードし、ブラウザに保存して使い回す
// ・AI の仕事は「説明文」だけ。服装・持ち物・注意は gear-engine.js がルールで決め、AI はそれを変えられない
// ・行先（景色）の判別も AI にさせない（gear-data.js の表で決まっている）
// ・GitHub Pages は COOP/COEP ヘッダーを付けられないので、CPU は1つで動く（WebGPU が使える端末では GPU を使う）
var GearLLM = (function () {
  var BASE = (document.currentScript && document.currentScript.src) || location.href;
  var MODELS = {
    standard: { url: 'https://huggingface.co/unsloth/Qwen3.5-2B-GGUF/resolve/main/Qwen3.5-2B-Q4_K_M.gguf', size: '1.2GB' },
    light: { url: 'https://huggingface.co/unsloth/Qwen3.5-0.8B-GGUF/resolve/main/Qwen3.5-0.8B-Q4_K_M.gguf', size: '0.5GB' }
  };
  var LANG_NAME = { ja: 'Japanese', en: 'English', ko: 'Korean', zh: 'Traditional Chinese' };
  var wllama = null, loading = null;

  // メモリの少ない端末（多くのスマホ）は軽いモデルにする
  function pick() { return (navigator.deviceMemory || 8) <= 4 ? MODELS.light : MODELS.standard; }

  function load(onProgress) {
    if (wllama) return Promise.resolve(wllama);
    if (loading) return loading;
    var model = pick();
    loading = import(new URL('vendor/wllama/index.js', BASE).href).then(function (mod) {
      var w = new mod.Wllama({ default: new URL('vendor/wllama/wasm/wllama.wasm', BASE).href });
      return w.loadModelFromUrl(model.url, {
        n_ctx: 4096,
        useCache: true,
        progressCallback: function (p) { if (p.total) onProgress(Math.round(p.loaded / p.total * 100)); }
      }).then(function () { wllama = w; return w; });
    });
    loading.catch(function () { loading = null; });
    return loading;
  }

  /**
   * 説明文を書かせる
   * @param {object} c { lang, place, weather, clothes: string[], must: string[], nice: string[], notes: string[] }（すべて見る人の言語の文）
   */
  function explain(c, onText, onProgress) {
    return load(onProgress).then(function (w) {
      var system = [
        'You help travellers in Japan decide what to wear and bring.',
        'Answer in ' + (LANG_NAME[c.lang] || 'English') + ' only, in plain friendly words, in at most 6 short sentences.',
        'The clothing and item lists below were already decided by safety rules. Never say an item is unnecessary and never remove items.',
        'Explain the two or three most important points for this place and weather, and how to use the layers (for example when to put a layer on).',
        'Do not invent facts about the place, opening hours or the weather. If something is not given, tell them to check the latest local information.'
      ].join('\n');
      var user = [
        'Place: ' + c.place,
        'Weather: ' + c.weather,
        'Clothing: ' + c.clothes.join(' / '),
        'Must bring: ' + c.must.join(' / '),
        'Good to have: ' + (c.nice.join(' / ') || '-'),
        'Notes: ' + c.notes.join(' / ')
      ].join('\n');
      return w.createChatCompletion({
        messages: [{ role: 'system', content: system }, { role: 'user', content: user }],
        max_tokens: 350, temperature: 0.3, stream: true,
        chat_template_kwargs: { enable_thinking: false }
      });
    }).then(function (stream) {
      var text = '';
      var it = stream[Symbol.asyncIterator]();
      function next() {
        return it.next().then(function (r) {
          if (r.done) return text;
          var d = r.value.choices && r.value.choices[0] && r.value.choices[0].delta;
          text += (d && d.content) || '';
          onText(text.replace(/\*\*/g, ''));
          return next();
        });
      }
      return next();
    });
  }

  // 汎用：決まった事実（facts）だけをもとに、見る人の言語で説明させる（旅程・食事カード・安全情報で使う）
  // rules … 守らせること（英語の文の配列）。facts … 説明のもとにする事実（見る人の言語の文の配列）
  function ask(lang, role, rules, facts, onText, onProgress) {
    return load(onProgress).then(function (w) {
      var system = [role, 'Answer in ' + (LANG_NAME[lang] || 'English') + ' only, in plain friendly words, in at most 8 short sentences.',
        'Use only the facts given. Do not invent places, times, prices, rules or weather. If a fact says information could not be retrieved, say so plainly and tell them to check the official source.'].concat(rules).join('\n');
      return w.createChatCompletion({
        messages: [{ role: 'system', content: system }, { role: 'user', content: 'Facts:\n- ' + facts.join('\n- ') }],
        max_tokens: 420, temperature: 0.3, stream: true,
        repeat_penalty: 1.15,   // 同じ文のくり返しを抑える（2026-12-16 の試験で、韓国語の説明が同じ文を何度もくり返したため）
        chat_template_kwargs: { enable_thinking: false }
      });
    }).then(function (stream) {
      var text = '';
      var it = stream[Symbol.asyncIterator]();
      function next() {
        return it.next().then(function (r) {
          if (r.done) return text.replace(/\*\*/g, '');
          var d = r.value.choices && r.value.choices[0] && r.value.choices[0].delta;
          text += (d && d.content) || '';
          onText(text.replace(/\*\*/g, ''));
          return next();
        });
      }
      return next();
    });
  }

  return { explain: explain, ask: ask, modelSize: function () { return pick().size; } };
})();
