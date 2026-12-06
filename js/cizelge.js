/* Haftalık takip çizelgesini A4 PDF olarak üretir (ProgramKarti tasarımı). */
window.Cizelge = {
  pdf: function (week, summary) {
    var K = 1240 / 794, cv = document.createElement('canvas'); cv.width = 1240; cv.height = 1754;
    var c = cv.getContext('2d'); c.scale(K, K);
    var A = 'Arial, Helvetica, sans-serif';
    function rr(x, y, w, h, r, fill) { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); c.fillStyle = fill; c.fill(); }
    function t(s, x, y, size, color, bold) { c.font = (bold ? 'bold ' : '') + size + 'px ' + A; c.fillStyle = color; c.fillText(s, x, y); }
    function wrap(s, x, y, w, size, lh, color) { c.font = size + 'px ' + A; c.fillStyle = color; var words = s.split(' '), line = ''; words.forEach(function (wd) { var d = line ? line + ' ' + wd : wd; if (c.measureText(d).width > w && line) { c.fillText(line, x, y); y += lh; line = wd; } else line = d; }); if (line) { c.fillText(line, x, y); y += lh; } return y; }
    function box(x, y, s) { c.strokeStyle = '#1F2430'; c.lineWidth = 1.6; c.strokeRect(x, y, s, s); }
    function face(x, y, k) { c.strokeStyle = '#1F2430'; c.lineWidth = 1.4; c.beginPath(); c.arc(x, y, 8, 0, 7); c.stroke(); c.fillStyle = '#1F2430'; c.beginPath(); c.arc(x - 3, y - 2, 1, 0, 7); c.arc(x + 3, y - 2, 1, 0, 7); c.fill(); c.beginPath(); if (k === 0) c.arc(x, y + 1, 4, 0.2, 2.9); else if (k === 1) { c.moveTo(x - 4, y + 4); c.lineTo(x + 4, y + 4); } else c.arc(x, y + 7, 4, 3.4, 6); c.stroke(); }
    function line(x, y, w) { c.strokeStyle = '#8A8F9C'; c.lineWidth = 1; c.beginPath(); c.moveTo(x, y); c.lineTo(x + w, y); c.stroke(); }
    function days(x, y) { var n = ['Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt', 'Paz']; c.font = '12px ' + A; n.forEach(function (d, i) { var px = x + i * 48; c.fillStyle = '#1F2430'; c.fillText(d, px, y); box(px + 26, y - 11, 11); }); }
    c.fillStyle = '#FFFFFF'; c.fillRect(0, 0, 794, 1123);
    rr(34, 34, 726, 82, 16, '#C8102E'); t('Filizadım', 58, 76, 30, '#FFFFFF', true); t('Haftalık takip çizelgem · ' + summary, 58, 103, 16, '#FFFFFF');
    t('Adım: ______________________', 34, 146, 13, '#1F2430'); t('Hafta başlangıcı: ______________', 397, 146, 13, '#1F2430');
    rr(34, 160, 726, 62, 12, '#FFF1CC'); t('Bu haftaki nedenim', 48, 182, 15, '#C8102E', true); line(48, 212, 698);
    var y = 236; c.fillStyle = '#1F2430'; c.fillRect(34, y, 726, 28);
    t('Gün', 42, y + 19, 12, '#FFFFFF', true); t('Plan', 134, y + 19, 12, '#FFFFFF', true); t('Yaptım', 566, y + 19, 12, '#FFFFFF', true); t('Nasıl hissettim?', 630, y + 19, 12, '#FFFFFF', true);
    y += 28;
    week.forEach(function (g) {
      var rest = g.title === 'Dinlenme', h = rest ? 36 : 58;
      if (!rest) { c.fillStyle = '#FDEEE2'; c.fillRect(34, y, 726, h); }
      c.strokeStyle = '#B9B4B2'; c.lineWidth = 1; c.strokeRect(34, y, 726, h); [124, 556, 622].forEach(function (x) { c.beginPath(); c.moveTo(x, y); c.lineTo(x, y + h); c.stroke(); });
      t(g.day, 42, y + h / 2 + 4, 12, '#1F2430', true);
      if (rest) { t('Dinlenme veya hafif esneme', 134, y + h / 2 + 4, 12, '#1F2430'); }
      else { t(g.title, 134, y + 18, 12, '#1F2430', true); wrap([g.warm, g.main, g.extra, g.cool].filter(Boolean).join(' · '), 134, y + 33, 412, 10.5, 12.5, '#333333'); box(582, y + h / 2 - 11, 22); face(645, y + h / 2, 0); face(676, y + h / 2, 1); face(707, y + h / 2, 2); }
      y += h;
    });
    y += 16;
    rr(34, y, 356, 56, 12, '#D3ECF8'); t('Su takibi', 46, y + 20, 15, '#C8102E', true); days(46, y + 42);
    rr(404, y, 356, 56, 12, '#E4DCF7'); t('Yeterli uyku', 416, y + 20, 15, '#C8102E', true); days(416, y + 42);
    y += 72;
    rr(34, y, 726, 128, 12, '#E7F2EB'); t('Programa uymak için', 46, y + 22, 15, '#C8102E', true);
    ['1. Saatini önceden belirle: ____ : ____', '2. Spor kıyafetini akşamdan hazırla.', '3. Bana eşlik edecek arkadaşım: ______________', '4. Bir gün kaçırırsam kendimi suçlamadan sıradaki planlı günde devam edeceğim.', '5. Haftayı tamamlarsam kendime ödülüm: ______________'].forEach(function (s, i) { t(s, 46, y + 44 + i * 18, 13, '#1F2430'); });
    y += 148;
    t('Hafta sonu değerlendirmem', 34, y + 14, 15, '#C8102E', true);
    ['İyi giden:', 'Zorlandığım:', 'Gelecek hafta değiştireceğim:'].forEach(function (s, i) { t(s, 34, y + 42 + i * 30, 13, '#1F2430'); line(34, y + 48 + i * 30, 726); });
    t('Genel bir rehberdir, tıbbi plan değildir. Ağrı veya sağlık sorunun varsa doktoruna danış.', 34, 1096, 11, '#1F2430');
    return PDF.canvasPdf(cv);
  }
};
