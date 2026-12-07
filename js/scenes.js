// 景色のイラスト（写真の権利処理が済むまでの仮画像）
var sceneCount = 0;

function sceneSvg(kind, label) {
  var defs, body;
  var gid = 'sg' + (++sceneCount);
  switch (kind) {
    case 'clouds':
      defs = grad(gid, ['#1E3346', '#6B6E86', '#D9733B']);
      body =
        '<circle cx="300" cy="150" r="34" fill="#F2B27A" opacity="0.9"/>' +
        '<path d="M0 250 L0 160 L90 110 L170 150 L260 95 L400 170 L400 250 Z" fill="#2A4459"/>' +
        '<path d="M120 128 L120 112 L132 112 L132 104 L150 104 L150 112 L168 112 L168 128 Z" fill="#142433"/>' +
        '<ellipse cx="80" cy="185" rx="140" ry="26" fill="#F6F3EC" opacity="0.92"/>' +
        '<ellipse cx="260" cy="195" rx="180" ry="30" fill="#F6F3EC" opacity="0.88"/>' +
        '<rect x="0" y="200" width="400" height="50" fill="#F6F3EC" opacity="0.95"/>';
      break;
    case 'sea':
      defs = grad(gid, ['#3B3F6B', '#C9607A', '#F2A65A']);
      var piers = '';
      for (var i = 0; i < 9; i++) piers += '<rect x="' + (40 + i * 40) + '" y="128" width="5" height="70" fill="#1E2236"/>';
      body =
        '<circle cx="110" cy="170" r="30" fill="#FFD08A"/>' +
        '<rect x="0" y="170" width="400" height="80" fill="#2B4E6E"/>' +
        '<rect x="0" y="172" width="400" height="4" fill="#F2A65A" opacity="0.6"/>' +
        '<rect x="20" y="122" width="360" height="7" fill="#1E2236"/>' + piers +
        '<path d="M0 250 L0 200 L60 192 L140 205 L230 196 L320 208 L400 198 L400 250 Z" fill="#1E2236"/>';
      break;
    case 'onsen':
      defs = grad(gid, ['#0F1C28', '#1E3346', '#3B5068']);
      var lanterns = '';
      for (var j = 0; j < 7; j++) {
        var x = 40 + j * 54;
        lanterns += '<circle cx="' + x + '" cy="150" r="16" fill="#F2B27A" opacity="0.25"/><circle cx="' + x + '" cy="150" r="7" fill="#FFD08A"/>';
      }
      body =
        '<path d="M0 135 L60 105 L120 135 L180 100 L250 135 L320 108 L400 135 L400 160 L0 160 Z" fill="#142433"/>' +
        lanterns +
        '<rect x="0" y="175" width="400" height="75" fill="#22405A"/>' +
        '<path d="M0 205 Q100 195 200 205 T400 205" stroke="#FFD08A" stroke-width="2" fill="none" opacity="0.45"/>' +
        '<path d="M200 168 Q200 140 240 140 Q280 140 280 168" stroke="#B8462F" stroke-width="7" fill="none"/>' +
        '<path d="M60 20 Q50 80 70 130 M90 10 Q80 70 95 125 M330 15 Q320 80 340 130" stroke="#6E8F5A" stroke-width="3" fill="none" opacity="0.8"/>';
      break;
    case 'grass':
      defs = grad(gid, ['#6B8FB3', '#E7B776', '#F0C987']);
      var blades = '';
      for (var k = 0; k < 40; k++) {
        var bx = k * 10 + 3, by = 175 + (k % 5) * 12;
        blades += '<path d="M' + bx + ' 250 Q' + (bx + 4) + ' ' + (by + 20) + ' ' + (bx + 10) + ' ' + by + '" stroke="#F6F3EC" stroke-width="2" fill="none" opacity="0.8"/>';
      }
      body =
        '<circle cx="320" cy="120" r="26" fill="#FFE2B0"/>' +
        '<path d="M0 170 Q100 130 200 160 T400 150 L400 250 L0 250 Z" fill="#B88A4A"/>' +
        '<path d="M0 200 Q120 170 240 195 T400 190 L400 250 L0 250 Z" fill="#C99B55"/>' + blades;
      break;
    case 'town':
      defs = grad(gid, ['#8CB4D6', '#CFE0EC', '#F6F3EC']);
      body =
        '<path d="M0 250 L0 185 L40 165 L80 185 L80 250 Z M300 250 L300 180 L345 160 L390 180 L400 175 L400 250 Z" fill="#4A4F57"/>' +
        '<rect x="170" y="110" width="60" height="140" fill="#F6F3EC" stroke="#4A4F57" stroke-width="3"/>' +
        '<path d="M155 112 L200 70 L245 112 Z" fill="#4A4F57"/>' +
        '<path d="M178 70 L200 45 L222 70 Z" fill="#4A4F57"/>' +
        '<circle cx="200" cy="135" r="14" fill="#F6F3EC" stroke="#142433" stroke-width="3"/>' +
        '<path d="M200 135 L200 126 M200 135 L207 138" stroke="#142433" stroke-width="2"/>' +
        '<path d="M80 250 L80 195 L130 175 L170 195 L170 250 Z M230 250 L230 195 L265 178 L300 195 L300 250 Z" fill="#6B7079"/>';
      break;
    case 'night':
      defs = grad(gid, ['#070D18', '#13233A', '#2A3D5C']);
      var lights = '', seed = 7;
      for (var n = 0; n < 140; n++) {
        seed = (seed * 9301 + 49297) % 233280;
        var lx = (seed / 233280) * 400;
        seed = (seed * 9301 + 49297) % 233280;
        var ly = 150 + (seed / 233280) * 60;
        lights += '<circle cx="' + lx.toFixed(1) + '" cy="' + ly.toFixed(1) + '" r="' + (n % 4 ? 1.1 : 1.8) + '" fill="' + (n % 3 ? '#FFD08A' : '#F6F3EC') + '"/>';
      }
      body =
        '<rect x="0" y="210" width="400" height="40" fill="#0B1424"/>' + lights +
        '<path d="M0 250 L0 205 L70 225 L140 215 L180 250 Z" fill="#05090F"/>' +
        '<path d="M250 250 L330 200 L400 215 L400 250 Z" fill="#05090F"/>';
      break;
    case 'port':
      defs = grad(gid, ['#1B2240', '#4A3D6B', '#C9607A']);
      body =
        '<rect x="0" y="175" width="400" height="75" fill="#141B33"/>' +
        '<path d="M188 175 Q200 120 192 70 L208 70 Q200 120 212 175 Z" fill="#D2363A"/>' +
        '<rect x="190" y="62" width="20" height="10" fill="#D2363A"/>' +
        '<path d="M192 180 Q200 210 196 240 L204 240 Q200 210 208 180 Z" fill="#D2363A" opacity="0.35"/>' +
        '<path d="M250 175 L250 140 L330 140 L360 175 Z" fill="#F6F3EC" opacity="0.85"/>' +
        '<path d="M0 175 L0 150 L60 150 L60 135 L110 135 L110 175 Z" fill="#0E1428"/>' +
        '<path d="M20 195 L120 195 M260 200 L380 200 M140 220 L260 220" stroke="#FFD08A" stroke-width="2" opacity="0.5"/>';
      break;
    case 'falls':
      defs = grad(gid, ['#2F4A34', '#4F6E4A', '#86A07A']);
      body =
        '<path d="M0 0 L150 0 L160 250 L0 250 Z" fill="#3A4A3E"/>' +
        '<path d="M250 0 L400 0 L400 250 L240 250 Z" fill="#3A4A3E"/>' +
        '<path d="M155 20 Q200 10 245 20 L250 200 L150 200 Z" fill="#E8EEF0" opacity="0.9"/>' +
        '<path d="M175 25 L170 200 M200 18 L200 200 M225 25 L230 200" stroke="#FFFFFF" stroke-width="3" opacity="0.8"/>' +
        '<ellipse cx="200" cy="215" rx="130" ry="28" fill="#5E8A93"/>' +
        '<ellipse cx="200" cy="205" rx="70" ry="10" fill="#FFFFFF" opacity="0.7"/>' +
        '<circle cx="40" cy="40" r="45" fill="#B8462F" opacity="0.55"/><circle cx="370" cy="60" r="50" fill="#D9733B" opacity="0.5"/>';
      break;
    case 'ijinkan':
      defs = grad(gid, ['#8CB4D6', '#CFE0EC', '#F6F3EC']);
      body =
        '<rect x="110" y="110" width="180" height="140" fill="#B5543A"/>' +
        '<path d="M100 112 L200 55 L300 112 Z" fill="#4A4F57"/>' +
        '<rect x="196" y="20" width="3" height="40" fill="#4A4F57"/>' +
        '<path d="M188 22 L206 22 L210 14 L194 16 Z" fill="#4A4F57"/>' +
        '<rect x="135" y="135" width="26" height="36" fill="#F6F3EC"/><rect x="239" y="135" width="26" height="36" fill="#F6F3EC"/>' +
        '<rect x="135" y="190" width="26" height="36" fill="#F6F3EC"/><rect x="239" y="190" width="26" height="36" fill="#F6F3EC"/>' +
        '<rect x="185" y="185" width="30" height="65" fill="#3B2A22"/>' +
        '<path d="M0 250 L0 215 L110 230 L110 250 Z M290 250 L290 230 L400 210 L400 250 Z" fill="#6E8F5A"/>';
      break;
    default: // basalt
      defs = grad(gid, ['#5E7D5A', '#93AC7E', '#D6E2C4']);
      var cols = '';
      for (var c = 0; c < 14; c++) {
        var cx = 50 + c * 22, top = 60 + (c % 3) * 14;
        cols += '<rect x="' + cx + '" y="' + top + '" width="20" height="' + (190 - top) + '" fill="' + (c % 2 ? '#4E545C' : '#5D646D') + '"/>';
      }
      body =
        cols +
        '<rect x="0" y="190" width="400" height="60" fill="#4B6B47"/>' +
        '<path d="M0 30 Q60 60 50 120 L0 140 Z M400 20 Q340 60 360 130 L400 140 Z" fill="#3F5E3B"/>';
  }
  return (
    '<svg viewBox="0 0 400 250" preserveAspectRatio="xMidYMid slice" role="img" aria-label="' + label + '">' +
    '<defs>' + defs + '</defs><rect width="400" height="250" fill="url(#' + gid + ')"/>' + body + '</svg>'
  );
}

function grad(id, colors) {
  var stops = colors.map(function (c, i) {
    return '<stop offset="' + Math.round((i / (colors.length - 1)) * 100) + '%" stop-color="' + c + '"/>';
  }).join('');
  return '<linearGradient id="' + id + '" x1="0" y1="0" x2="0" y2="1">' + stops + '</linearGradient>';
}
