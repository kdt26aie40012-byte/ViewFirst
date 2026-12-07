// 日の出・日の入り時刻の計算（Sunrise equation の簡易版）
// 戻り値は日本時間（JST）の 0時からの分数
function sunTimes(y, m, d, lat, lng) {
  var rad = Math.PI / 180;
  var sin = function (x) { return Math.sin(x * rad); };
  var cos = function (x) { return Math.cos(x * rad); };

  var jdate = Date.UTC(y, m - 1, d) / 86400000 + 2440587.5;
  var n = Math.ceil(jdate - 2451545.0 + 0.0008);
  var jStar = n - lng / 360;
  var M = (357.5291 + 0.98560028 * jStar) % 360;
  var C = 1.9148 * sin(M) + 0.02 * sin(2 * M) + 0.0003 * sin(3 * M);
  var lambda = (M + C + 180 + 102.9372) % 360;
  var jTransit = 2451545.0 + jStar + 0.0053 * sin(M) - 0.0069 * sin(2 * lambda);
  var sinDec = sin(lambda) * sin(23.4397);
  var cosDec = Math.cos(Math.asin(sinDec));
  var cosW = (sin(-0.833) - sin(lat) * sinDec) / (cos(lat) * cosDec);
  var w = Math.acos(cosW) / rad;

  function toJstMinutes(j) {
    var date = new Date((j - 2440587.5) * 86400000 + 9 * 3600000);
    return date.getUTCHours() * 60 + date.getUTCMinutes();
  }
  return { rise: toJstMinutes(jTransit - w / 360), set: toJstMinutes(jTransit + w / 360) };
}

function formatMinutes(min) {
  min = ((min % 1440) + 1440) % 1440;
  var h = Math.floor(min / 60), mm = min % 60;
  return (h < 10 ? '0' : '') + h + ':' + (mm < 10 ? '0' : '') + mm;
}
