// 時間の逆算（神戸版）
// 全国版は「宿→景色」を固定の分数で引いていたが、神戸版は区間（徒歩・バス・ケーブル・ロープウェー）ごとに
// 乗車時間・待ち時間（運行間隔）・始発と最終を持ち、旅行日の曜日・祝日・季節で運行時間を選んで判定する。
// 時刻はすべて 0時からの分数。公式で確認できなかった値は「未確認」として扱い、推測で埋めない。

// ---------- 祝日（内閣府「国民の祝日」2026・2027年。振替休日・国民の休日を含む） ----------
var HOLIDAYS = [
  '2026-01-01', '2026-01-12', '2026-02-11', '2026-02-23', '2026-03-20', '2026-04-29', '2026-05-03', '2026-05-04',
  '2026-05-05', '2026-05-06', '2026-07-20', '2026-08-11', '2026-09-21', '2026-09-22', '2026-09-23', '2026-10-12',
  '2026-11-03', '2026-11-23',
  '2027-01-01', '2027-01-11', '2027-02-11', '2027-02-23', '2027-03-21', '2027-03-22', '2027-04-29', '2027-05-03',
  '2027-05-04', '2027-05-05', '2027-07-19', '2027-08-11', '2027-09-20', '2027-09-23', '2027-10-11', '2027-11-03',
  '2027-11-23'
];
var DOW = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'];
// 曜日の組み合わせ。祝日は曜日にかかわらず 'hol' として扱う（多くの交通・施設が祝日を休日ダイヤにするため）
var DAYSETS = {
  all: ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun', 'hol'],
  weekday: ['mon', 'tue', 'wed', 'thu', 'fri'],
  weekend: ['sat', 'sun', 'hol']
};

function toMin(hhmm) {
  var p = hhmm.split(':');
  return +p[0] * 60 + +p[1];
}

// 存在しない日付（2/30 など）は null を返す
function parseDate(str) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(str || '')) return null;
  var p = str.split('-').map(Number);
  var d = new Date(p[0], p[1] - 1, p[2]);
  if (d.getFullYear() !== p[0] || d.getMonth() !== p[1] - 1 || d.getDate() !== p[2]) return null;
  return { y: p[0], m: p[1], d: p[2], dow: d.getDay(), str: str };
}

function isHoliday(date) { return HOLIDAYS.indexOf(date.str) !== -1; }
function dayCode(date) { return isHoliday(date) ? 'hol' : DOW[date.dow]; }

// 'MM-DD' の期間（年をまたぐ期間にも対応）に入っているか
function inPeriod(date, from, to) {
  if (!from) return true;
  var v = date.m * 100 + date.d;
  var f = +from.replace('-', ''), t = +to.replace('-', '');
  return f <= t ? v >= f && v <= t : v >= f || v <= t;
}

// 休業・運休の判定
// owner.closedDates: ['MM-DD', …] 毎年の休み（年末年始など）
// owner.closedRanges: [['YYYY-MM-DD', 'YYYY-MM-DD'], …] その年だけの長期運休（点検・工事）
// owner.closedNth: [{ dow: 2, nth: [2, 4], months: [10, 11, …] }] 第2・第4火曜など（祝日なら営業。months があればその月だけ）
function isClosed(owner, date) {
  if (!owner) return false;
  if (owner.closedDates && owner.closedDates.indexOf(date.str.slice(5)) !== -1) return true;
  if (owner.closedRanges && owner.closedRanges.some(function (r) { return date.str >= r[0] && date.str <= r[1]; })) return true;
  if (owner.closedNth && !isHoliday(date)) {
    var nth = Math.ceil(date.d / 7);
    if (owner.closedNth.some(function (c) {
      return c.dow === date.dow && c.nth.indexOf(nth) !== -1 && (!c.months || c.months.indexOf(date.m) !== -1);
    })) return true;
  }
  return false;
}

// その日の運行・営業ルールを選ぶ（上から順に最初に当てはまるもの）
// rule: { from:'MM-DD', to:'MM-DD', days:'all'|'weekday'|'weekend'|['mon',…,'hol'], first, last, backLast, open, close, lo, lastEntry, closed, unknown }
// どのルールにも当てはまらない日は「休み」、unknown:true のルールは「公式で未確認」
function ruleFor(rules, date, owner) {
  if (isClosed(owner, date)) return { closed: true };
  if (!rules) return { unknown: true };
  var code = dayCode(date);
  for (var i = 0; i < rules.length; i++) {
    var r = rules[i];
    var days = typeof r.days === 'string' ? DAYSETS[r.days] : (r.days || DAYSETS.all);
    if (days.indexOf(code) !== -1 && inPeriod(date, r.from, r.to)) return r;
  }
  return { closed: true };
}

function isTransit(leg) { return leg.mode !== 'walk'; }

// 運賃が時期で変わる区間（クリスマス期間のロープウェーなど）
function fareFor(leg, date) {
  if (leg.fares) {
    for (var i = 0; i < leg.fares.length; i++) if (inPeriod(date, leg.fares[i].from, leg.fares[i].to)) return leg.fares[i].fare;
  }
  return leg.fare || 0;
}

// 行き：到着目標から区間を逆にたどり、各区間の「遅くともこの便に乗る」時刻を出す
// 待ち時間は運行間隔ぶんを見込む（時刻表データ GTFS-JP を入れれば、実際の便に置き換えられる）
function planOutbound(legs, target, date) {
  var t = target;
  var steps = [];
  for (var i = legs.length - 1; i >= 0; i--) {
    var leg = legs[i];
    var board = t - leg.ride;
    var step = { leg: leg, board: board, wait: 0, problem: null, fare: fareFor(leg, date) };
    if (isTransit(leg)) {
      var rule = ruleFor(leg.service, date, leg);
      step.rule = rule;
      if (rule.closed) step.problem = 'closed';
      else if (rule.unknown) step.problem = 'unknown';
      else if (rule.first && board < toMin(rule.first)) step.problem = 'beforeFirst';
      else if (rule.last && board > toMin(rule.last)) step.problem = 'afterLast';
      step.wait = rule.every || leg.every || 0;
    }
    t = board - step.wait;
    steps.unshift(step);
  }
  return { depart: t, steps: steps };
}

// 帰り：各区間の最終便から逆にたどり、「展望地点を何時までに出れば帰れるか」を出す
// 最終便が公式で確認できない区間があれば unknown を返す（推測の時刻は出さない）
function latestReturn(legs, date) {
  var back = legs.slice().reverse();
  var t = Infinity;
  var limitBy = null;
  for (var i = back.length - 1; i >= 0; i--) {
    var leg = back[i];
    if (!isTransit(leg)) { t -= leg.ride; continue; }
    var rule = ruleFor(leg.service, date, leg);
    if (rule.closed) return { closed: true, leg: leg };
    var last = rule.backLast || (leg.sameBothWays ? rule.last : null);
    if (rule.unknown || !last) return { unknown: true, leg: leg };
    var board = Math.min(toMin(last), t - leg.ride);
    if (board === toMin(last)) limitBy = leg;
    t = board;
  }
  return { latest: t === Infinity ? null : t, limitBy: limitBy };
}

// 店・施設がその時刻に開いているか
function openStatus(place, at, date) {
  var rule = ruleFor(place.hours, date, place);
  if (rule.closed) return { state: 'closedDay' };
  if (rule.unknown) return { state: 'unknown' };
  var open = toMin(rule.open), lo = toMin(rule.lo || rule.close);
  if (at < open) return { state: 'notYet', rule: rule };
  if (at > lo) return { state: 'closed', rule: rule };
  return { state: 'open', rule: rule };
}

// 宿の最寄りの拠点（三宮・新神戸など）に合う経路を選ぶ
function routeFor(spot, hotel) {
  return spot.routes.filter(function (r) { return r.hub === hotel.hub; })[0] || spot.routes[0];
}

// ---------- いまの時間に合わせる ----------
// 日本時間のいま（旅行者の端末が海外の時刻でも、神戸の時刻で考える）
function nowJST() {
  var d = new Date(Date.now() + 9 * 3600 * 1000);
  var p2 = function (n) { return (n < 10 ? '0' : '') + n; };
  return { str: d.getUTCFullYear() + '-' + p2(d.getUTCMonth() + 1) + '-' + p2(d.getUTCDate()), min: d.getUTCHours() * 60 + d.getUTCMinutes() };
}

// 行き（いまから出る）：区間を順にたどる。始発前なら始発を待ち、最終を過ぎた区間があれば乗れない
// 待ち時間は planOutbound と同じく運行間隔ぶんを見込む
function planForward(legs, now, date) {
  var t = now, unknown = false;
  for (var i = 0; i < legs.length; i++) {
    var leg = legs[i];
    if (isTransit(leg)) {
      var rule = ruleFor(leg.service, date, leg);
      if (rule.closed) return { fail: 'closed', leg: leg };
      if (rule.unknown) unknown = true;
      if (rule.first && t < toMin(rule.first)) t = toMin(rule.first);
      if (rule.last && t > toMin(rule.last)) return { fail: 'afterLast', leg: leg };
      t += rule.every || leg.every || 0;
    }
    t += leg.ride;
  }
  return { arrive: t, unknown: unknown };
}

// いまから宿（拠点）を出て、その景色を見られるか
//  見られる時間帯：夕方〜夜の景色＝日没30分前から、施設の閉まる時刻・帰りの最終に間に合う時刻まで
//                  日中の景色＝日の出（または施設が開く時刻）から日没（または施設の最終入場）まで
//  条件：着いてから少なくとも MIN_STAY 分（景色ごとの滞在時間がそれより短ければその分）見られ、
//        見られる時間帯が始まるまで 60分以上待たないこと
var NOW_MIN_STAY = 20, NOW_MAX_WAIT = 60;
function nowPlan(spot, hotel, date, now) {
  var plan = buildPlan(spot, hotel, date);
  var sun = sunTimes(date.y, date.m, date.d, spot.lat, spot.lng);
  var evening = spot.time !== 'day';
  var start = evening ? (plan.refKey === 'sunset' ? plan.sunRef : plan.target) - 30 : sun.rise;
  var end = evening ? plan.viewEnd + 120 : sun.set;
  var venueUnknown = false;
  if (spot.venue) {
    var v = plan.venue;
    if (v.closed) return { ok: false, reason: 'closed' };
    if (v.unknown) venueUnknown = true;
    else {
      var vEnd = v.lastEntry || v.lo || v.close ? toMin(v.lastEntry || v.lo || v.close) : null;
      // 施設が夕景の時間より前に閉まる日（冬の須磨浦山上遊園など）は、開いている時間を「見られる時間」にする
      if (evening && vEnd !== null && vEnd <= start && v.open) start = toMin(v.open);
      if (v.open) start = Math.max(start, toMin(v.open));
      if (vEnd !== null) end = Math.min(end, vEnd);
    }
  }
  if (plan.ret.closed) return { ok: false, reason: 'closed' };
  if (plan.ret.latest !== null && plan.ret.latest !== undefined) end = Math.min(end, plan.ret.latest);
  var go = planForward(plan.legs, now, date);
  if (go.fail) return { ok: false, reason: go.fail };
  var stay = Math.min(spot.stayMins || 60, NOW_MIN_STAY);
  var from = Math.max(go.arrive, start);
  if (from + stay > end) return { ok: false, reason: 'late', arrive: go.arrive, end: end };
  if (start - go.arrive > NOW_MAX_WAIT) return { ok: false, reason: 'early', arrive: go.arrive, start: start };
  return { ok: true, arrive: go.arrive, start: start, end: end, wait: Math.max(0, start - go.arrive), unknown: go.unknown || venueUnknown || !!plan.ret.unknown };
}

// 1つの景色について、選んだ宿からの計画をまとめて作る
function buildPlan(spot, hotel, date) {
  var sun = sunTimes(date.y, date.m, date.d, spot.lat, spot.lng);
  var ref = null, refKey = null;
  if (spot.timing.ref === 'sunrise') { ref = sun.rise; refKey = 'sunrise'; }
  else if (spot.timing.ref === 'sunset') { ref = sun.set; refKey = 'sunset'; }
  var target = spot.timing.ref === 'fixed' ? toMin(spot.timing.at) : ref + spot.timing.offset;

  // 景色の施設（ポートタワー・ロープウェー・公園など）がその日に開いているか
  var venue = spot.venue ? ruleFor(spot.venue.hours, date, spot.venue) : null;

  var route = routeFor(spot, hotel);
  var first = hotel.toHub ? [{ mode: 'walk', ride: hotel.toHub.mins, est: hotel.toHub.est, from: hotel.short || hotel.name, to: route.hubName }] : [];
  var legs = first.concat(route.legs);
  var out = planOutbound(legs, target, date);
  var viewEnd = target + (spot.stayMins || 60);
  var ret = latestReturn(legs, date);
  return {
    sunRef: ref, refKey: refKey, target: target, viewEnd: viewEnd,
    venue: venue, route: route, legs: legs, out: out, ret: ret,
    fare: out.steps.reduce(function (sum, s) { return sum + s.fare; }, 0),
    transitProblem: out.steps.some(function (s) { return s.problem && s.problem !== 'unknown'; }),
    transitUnknown: out.steps.some(function (s) { return s.problem === 'unknown'; }),
    missLast: !!ret.closed || (ret.latest !== null && ret.latest !== undefined && viewEnd > ret.latest)
  };
}
