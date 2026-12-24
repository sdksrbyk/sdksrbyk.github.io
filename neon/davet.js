// Davet linki sayfası: ?d=K8MK8JD-212 (meydan okuma) ya da ?o=7KQ2M (düello odası).
// Oyun yüklüyse "Oyna" oyunu açar; değilse Google Play açılır ve kod, Play'in
// yükleme kaydıyla (referrer) oyunun ilk açılışına taşınır (oyunda: Invite.fromInstall).
(function () {
  'use strict';
  // [oyunun adı, başlık, açıklama, hedef yazısı, modlar K/Z/I/T, oda, canlı, oyna, ipucu, Play bağlantısı, kopyala, kopyalandı, yalnızca Android, kodsuz açıklama]
  var T = {
    tr: ['NEON SİMETRİ', 'BENİ GEÇ!', 'Arkadaşın seni aynı parkurda yarışa çağırıyor. Aynı kapılar, aynı sıra.', 'GEÇMEN GEREKEN', ['Kolay', 'Zor', 'İnsanüstü', 'Ters Ayna'], 'ODA', 'Canlı düello', 'Oyna', 'Oyun yüklüyse hemen açılır. Yüklü değilse Google Play açılır, yükleyince davet seni bekler.', 'Açılmadı mı? Google Play’e git', 'kopyala', 'Kopyalandı', 'Oyun şimdilik yalnızca Android’de.', 'Tek parmak, iki top, saf refleks. Google Play’de ücretsiz.'],
    en: ['NEON SYMMETRY', 'BEAT ME!', 'Your friend challenges you on the same course. Same gates, same order.', 'SCORE TO BEAT', ['Easy', 'Hard', 'God Mode', 'Reverse Mirror'], 'ROOM', 'Live duel', 'Play', 'Opens right away if the game is installed. If not, Google Play opens and the invite waits for you.', 'Didn’t open? Go to Google Play', 'copy', 'Copied', 'The game is only on Android for now.', 'One finger, two balls, pure reflex. Free on Google Play.'],
    es: ['NEON SYMMETRY', '¡SUPÉRAME!', 'Tu amigo te reta en el mismo recorrido. Las mismas puertas, en el mismo orden.', 'PUNTOS A SUPERAR', ['Fácil', 'Difícil', 'Modo Dios', 'Espejo Inverso'], 'SALA', 'Duelo en vivo', 'Jugar', 'Si tienes el juego, se abre al momento. Si no, se abre Google Play y la invitación te espera.', '¿No se abrió? Ir a Google Play', 'copiar', 'Copiado', 'Por ahora el juego solo está en Android.', 'Un dedo, dos bolas, puro reflejo. Gratis en Google Play.'],
    pt: ['NEON SYMMETRY', 'ME SUPERE!', 'Seu amigo desafia você no mesmo percurso. Os mesmos portões, na mesma ordem.', 'PONTOS A SUPERAR', ['Fácil', 'Difícil', 'Modo Deus', 'Espelho Invertido'], 'SALA', 'Duelo ao vivo', 'Jogar', 'Se o jogo estiver instalado, abre na hora. Se não, o Google Play abre e o convite espera por você.', 'Não abriu? Ir para o Google Play', 'copiar', 'Copiado', 'Por enquanto o jogo só existe no Android.', 'Um dedo, duas bolas, puro reflexo. Grátis no Google Play.'],
    de: ['NEON SYMMETRY', 'SCHLAG MICH!', 'Dein Freund fordert dich auf derselben Strecke heraus. Dieselben Tore, dieselbe Reihenfolge.', 'ZU SCHLAGEN', ['Leicht', 'Schwer', 'Gottmodus', 'Umgekehrter Spiegel'], 'RAUM', 'Live-Duell', 'Spielen', 'Ist das Spiel installiert, öffnet es sich sofort. Sonst öffnet sich Google Play und die Einladung wartet auf dich.', 'Nichts passiert? Zu Google Play', 'kopieren', 'Kopiert', 'Das Spiel gibt es derzeit nur für Android.', 'Ein Finger, zwei Kugeln, purer Reflex. Kostenlos bei Google Play.'],
    fr: ['NEON SYMMETRY', 'BATS-MOI !', 'Ton ami te défie sur le même parcours. Les mêmes portes, dans le même ordre.', 'SCORE À BATTRE', ['Facile', 'Difficile', 'Mode Dieu', 'Miroir Inversé'], 'SALLE', 'Duel en direct', 'Jouer', 'Si le jeu est installé, il s’ouvre tout de suite. Sinon, Google Play s’ouvre et l’invitation t’attend.', 'Rien ne s’ouvre ? Aller sur Google Play', 'copier', 'Copié', 'Le jeu n’existe que sur Android pour l’instant.', 'Un doigt, deux billes, pur réflexe. Gratuit sur Google Play.'],
    id: ['NEON SYMMETRY', 'KALAHKAN AKU!', 'Temanmu menantangmu di lintasan yang sama. Gerbang sama, urutan sama.', 'SKOR YANG HARUS DILEWATI', ['Mudah', 'Sulit', 'Mode Dewa', 'Cermin Terbalik'], 'RUANG', 'Duel langsung', 'Main', 'Jika game sudah terpasang, langsung terbuka. Jika belum, Google Play terbuka dan undangannya menunggumu.', 'Tidak terbuka? Buka Google Play', 'salin', 'Disalin', 'Saat ini game hanya ada di Android.', 'Satu jari, dua bola, murni refleks. Gratis di Google Play.'],
    it: ['NEON SYMMETRY', 'BATTIMI!', 'Il tuo amico ti sfida sullo stesso percorso. Stesse porte, stesso ordine.', 'PUNTI DA SUPERARE', ['Facile', 'Difficile', 'Modalità Dio', 'Specchio inverso'], 'STANZA', 'Duello dal vivo', 'Gioca', 'Se il gioco è installato si apre subito. Altrimenti si apre Google Play e l’invito ti aspetta.', 'Non si è aperto? Vai su Google Play', 'copia', 'Copiato', 'Per ora il gioco è solo su Android.', 'Un dito, due sfere, puro riflesso. Gratis su Google Play.'],
    pl: ['NEON SYMMETRY', 'POBIJ MNIE!', 'Znajomy wyzywa cię na tej samej trasie. Te same bramki, ta sama kolejność.', 'WYNIK DO POBICIA', ['Łatwy', 'Trudny', 'Tryb boga', 'Odwrócone lustro'], 'POKÓJ', 'Pojedynek na żywo', 'Graj', 'Jeśli gra jest zainstalowana, otworzy się od razu. Jeśli nie, otworzy się Google Play, a zaproszenie poczeka.', 'Nic się nie otwiera? Przejdź do Google Play', 'kopiuj', 'Skopiowano', 'Na razie gra jest tylko na Androida.', 'Jeden palec, dwie kule, czysty refleks. Za darmo w Google Play.'],
    ru: ['NEON SYMMETRY', 'ОБГОНИ МЕНЯ!', 'Друг вызывает тебя на ту же трассу. Те же ворота, тот же порядок.', 'НУЖНО ПРЕВЗОЙТИ', ['Лёгкий', 'Сложный', 'Режим бога', 'Обратное зеркало'], 'КОМНАТА', 'Дуэль вживую', 'Играть', 'Если игра установлена, она откроется сразу. Если нет, откроется Google Play, а приглашение подождёт.', 'Не открылось? Перейти в Google Play', 'скопировать', 'Скопировано', 'Пока игра есть только на Android.', 'Один палец, два шара, чистая реакция. Бесплатно в Google Play.'],
    ja: ['NEON SYMMETRY', '勝てるかな？', '友だちが同じコースで勝負を挑んでいます。ゲートも順番もまったく同じ。', '目標スコア', ['イージー', 'ハード', 'ゴッドモード', 'リバースミラー'], 'ルーム', 'ライブデュエル', 'プレイ', 'インストール済みならすぐに開きます。未インストールなら Google Play が開き、招待はそのまま残ります。', '開かないときは Google Play へ', 'コピー', 'コピーしました', '現在は Android 版のみです。', '指1本、ボール2つ、純粋な反射神経。Google Play で無料。'],
    ko: ['NEON SYMMETRY', '날 이겨 봐!', '친구가 같은 코스에서 도전장을 보냈어요. 게이트도, 순서도 똑같아요.', '넘어야 할 점수', ['쉬움', '어려움', '신 모드', '리버스 미러'], '방', '실시간 대결', '플레이', '게임이 설치되어 있으면 바로 열려요. 없으면 Google Play가 열리고, 초대는 그대로 기다려요.', '열리지 않나요? Google Play로 이동', '복사', '복사됨', '지금은 Android에서만 할 수 있어요.', '손가락 하나, 공 두 개, 순수한 반사신경. Google Play에서 무료.'],
    vi: ['NEON SYMMETRY', 'VƯỢT MÌNH ĐI!', 'Bạn của bạn thách đấu trên cùng một đường. Cùng cổng, cùng thứ tự.', 'ĐIỂM CẦN VƯỢT', ['Dễ', 'Khó', 'Chế độ Thần', 'Gương ngược'], 'PHÒNG', 'Đấu trực tiếp', 'Chơi', 'Nếu đã cài trò chơi, nó sẽ mở ngay. Nếu chưa, Google Play sẽ mở và lời mời vẫn chờ bạn.', 'Không mở được? Tới Google Play', 'sao chép', 'Đã sao chép', 'Hiện trò chơi chỉ có trên Android.', 'Một ngón tay, hai quả bóng, thuần phản xạ. Miễn phí trên Google Play.'],
  };
  var q = new URLSearchParams(location.search), $ = function (id) { return document.getElementById(id); };
  var lang = (q.get('hl') || navigator.language || 'en').slice(0, 2).toLowerCase(); if (!T[lang]) lang = 'en';
  var t = T[lang], up = function (k) { return (q.get(k) || '').toUpperCase(); };
  var m = /^([KZIT])([0-9A-HJKMNP-TV-Z]{6})(?:-(\d{1,7}))?$/.exec(up('d'));
  var room = !m && /^[0-9A-HJKMNP-TV-Z]{5}$/.test(up('o')) ? up('o') : '', code = m ? m[0] : room;
  document.documentElement.lang = lang;
  $('brand').textContent = t[0];
  $('h').textContent = code ? t[1] : t[0]; $('sub').textContent = code ? t[2] : t[13];
  $('t').hidden = !code;
  $('tl').textContent = room ? t[5] : t[3]; $('tl').hidden = !room && !(m && m[3]);
  $('target').textContent = room || (m && m[3] ? Number(m[3]).toLocaleString(lang) : ''); $('target').hidden = !$('target').textContent;
  $('mode').textContent = room ? t[6] : m ? t[4]['KZIT'.indexOf(m[1])] : '';

  // Play bağlantısı: davetle gelen kurulumlar Play Console'da "davet" kaynağıyla sayılır.
  var PKG = 'com.neon.simetri', android = /Android/i.test(navigator.userAgent), ios = /iPhone|iPad|iPod/i.test(navigator.userAgent);
  var play = 'https://play.google.com/store/apps/details?id=' + PKG + (code ? '&referrer=' + encodeURIComponent('utm_source=davet&utm_campaign=' + (room ? 'oda' : 'meydan') + '&utm_content=' + code) : '');
  $('go').textContent = '▶\u00A0\u00A0' + t[7];
  $('go').href = android && code ? 'intent://' + location.host + location.pathname + location.search + '#Intent;scheme=https;package=' + PKG + ';S.browser_fallback_url=' + encodeURIComponent(play) + ';end' : play;
  $('hint').textContent = android ? t[8] : t[12]; $('hint').hidden = android && !code;
  $('play').textContent = t[9]; $('play').href = play; $('play').hidden = !android || !code;
  if (ios) $('go').hidden = true;
  $('code').hidden = !code; $('code').textContent = code + ' · ' + t[10];
  $('code').addEventListener('click', function () {
    navigator.clipboard.writeText(code).then(function () { $('code').textContent = t[11] + ' ✓'; setTimeout(function () { $('code').textContent = code + ' · ' + t[10]; }, 1800); }).catch(function () {});
  });

  // Küçük canlı sahne: iki top ayna gibi, kapıların boşluğundan geçer.
  var x = $('c').getContext('2d'), W = 390, H = 210, G = [], COL = ['#00F0FF', '#FF2EC4', '#B14EFF', '#C6FF3D'], off = 80, last = 0, spawn = 0, n = 0;
  var still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  function rr(a, y, w, h, r) { x.beginPath(); if (x.roundRect) x.roundRect(a, y, w, h, r); else x.rect(a, y, w, h); x.fill(); }
  function bar(a, b, y, c) { if (b - a < 2) return; x.shadowColor = c; x.shadowBlur = 12; x.fillStyle = c; rr(a, y, b - a, 8, 4); x.shadowBlur = 0; if (b - a > 8) { x.fillStyle = 'rgba(255,255,255,.75)'; x.fillRect(a + 3, y + 3, b - a - 6, 2); } }
  function draw(now) {
    var dt = Math.min(0.05, (now - last) / 1000 || 0.016), i, g, s, c, cx, gr; last = now; spawn -= dt;
    if (spawn <= 0) { G.push({ y: -10, o: 34 + Math.random() * 120, c: COL[n++ % 4] }); spawn = 1; }
    for (i = 0; i < G.length; i++) G[i].y += 74 * dt;
    while (G[0] && G[0].y > H + 10) G.shift();
    for (g = null, i = 0; i < G.length; i++) if (G[i].y < 156) { g = G[i]; break; }
    if (g) off += (g.o - off) * Math.min(1, dt * 5);
    x.setTransform(2, 0, 0, 2, 0, 0); x.fillStyle = '#060814'; x.fillRect(0, 0, W, H); x.strokeStyle = 'rgba(0,184,255,.10)'; x.lineWidth = 1;
    for (i = 1; i <= 6; i++) for (s = -1; s < 2; s += 2) { x.beginPath(); x.moveTo(W / 2 + s * i * 14, 0); x.lineTo(W / 2 + s * i * 62, H); x.stroke(); }
    x.shadowColor = '#7DF3FF'; x.shadowBlur = 10; x.fillStyle = '#CFFBFF'; x.fillRect(W / 2 - 1, 0, 2, H); x.shadowBlur = 0;
    for (i = 0; i < G.length; i++) { g = G[i]; x.globalAlpha = g.y > 166 ? 0.35 : 1; bar(0, W / 2 - g.o - 27, g.y, g.c); bar(W / 2 - g.o + 27, W / 2 + g.o - 27, g.y, g.c); bar(W / 2 + g.o + 27, W, g.y, g.c); }
    x.globalAlpha = 1;
    for (s = -1; s < 2; s += 2) {
      c = s < 0 ? '#FF3350' : '#2F6BFF'; cx = W / 2 + s * off; gr = x.createRadialGradient(cx, 160, 1, cx, 160, 12);
      gr.addColorStop(0, '#fff'); gr.addColorStop(0.35, '#fff'); gr.addColorStop(0.5, c); gr.addColorStop(1, c);
      x.shadowColor = c; x.shadowBlur = 22; x.fillStyle = gr; x.beginPath(); x.arc(cx, 160, 12, 0, 7); x.fill(); x.shadowBlur = 0;
    }
    if (!still || n < 3) requestAnimationFrame(draw);
  }
  requestAnimationFrame(draw);
})();
