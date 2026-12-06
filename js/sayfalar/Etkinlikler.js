Filiz.define('Etkinlikler', `
<div style="background:var(--ground,#FFF9F7);color:#1F2430;font-family:Inter,sans-serif;line-height:1.6">
<dc-import name="Navbar" hint-size="100%,90px"></dc-import>
<header style="padding:72px 5%;background:#FBE9EB"><h1 style="font-size:46px;color:var(--main,#C8102E)">Etkinlikler</h1><p style="font-size:18px">Yaklaşan buluşmalarımız ve geçmişten notlar.</p></header>
<section style="padding:64px 5%;display:flex;flex-direction:column;gap:24px"><h2>Yaklaşan etkinlikler</h2>
<div class="cg" style="gap:24px"><sc-for list="{{next}}" as="e" hint-placeholder-count="4"><article class="ev" style="padding:28px;border-radius:20px;background:#FFFFFF;border-top:8px solid {{e.color}};display:flex;flex-direction:column;gap:10px;align-items:flex-start"><p>[TARİH] · [SAAT]</p><h3>{{e.name}}</h3><p>{{e.place}}</p><a class="go" href="iletisim.html" style="padding:12px 22px;border-radius:999px;text-decoration:none">Katılmak istiyorum</a></article></sc-for></div></section>
<section style="padding:0 5% 72px;display:flex;flex-direction:column;gap:24px"><h2>Geçmiş etkinlikler</h2><p>Birlikte neler konuştuk, aklımızda neler kaldı?</p>
<sc-for list="{{past}}" as="e" hint-placeholder-count="3"><article class="ev" style="display:flex;flex-wrap:wrap;gap:24px;padding:28px;border-radius:24px;background:#FFFFFF;border-left:12px solid {{e.color}}">
<div aria-hidden="true" style="flex:0 1 220px;min-height:140px;border-radius:16px;background:{{e.color}};display:flex;align-items:center;justify-content:center"><svg width="150" height="100" viewBox="0 0 150 100" fill="#FFFFFF"><circle cx="35" cy="38" r="14"/><path d="M12 95q0-38 23-38t23 38z"/><circle cx="115" cy="38" r="14"/><path d="M92 95q0-38 23-38t23 38z"/><circle cx="75" cy="25" r="18"/><path d="M45 100q0-50 30-50t30 50z"/></svg></div>
<div style="flex:1 1 320px"><p>Güz dönemi · Kampüs</p><h3>{{e.name}}</h3><p>{{e.summary}}</p><details><summary>Neler konuşuldu? Detayları aç</summary><p><strong>Konu:</strong> {{e.topic}}</p><p><strong>Önemli noktalar:</strong></p><ul><li>{{e.a}}</li><li>{{e.b}}</li><li>{{e.c}}</li></ul><p><strong>Düzenleyen:</strong> Kulüp ekibi. Buluşma soru-cevap ve kısa bir sohbetle tamamlandı.</p></details></div>
</article></sc-for></section>
<dc-import name="Footer" hint-size="100%,520px"></dc-import>
</div>
`, (DCLogic) => {
class Component extends DCLogic {
renderVals() {
return {
next: [['Sağlık Yürüyüşü', '[BULUŞMA YERİ]', '#C8102E'], ['Dengeli Tabak Atölyesi', '[SALON]', '#1E6B45'], ['Sağlıklı Yaşam Söyleşisi', '[SALON]', '#0B5C8C'], ['Voleybol Turnuvası', '[SPOR SALONU]', '#A84300']].map(([name, place, color]) => ({ name, place, color })),
past: [['Su Farkındalığı Buluşması', 'Gün içinde su içme alışkanlığı üzerine bir buluşma.', 'Düzenli su tüketimi', 'Susamayı beklememek', 'Şişe taşımak', 'Şekerli içecek yerine su', '#0B5C8C'], ['Dengeli Tabak Söyleşisi', 'Tabaktaki besin gruplarını konuştuk.', 'Dengeli beslenme', 'Çeşitlilik', 'Sebze ve meyveye yer açmak', 'Öğün atlamamak', '#1E6B45'], ['Kampüs Yürüyüşü', 'Birlikte yürüyüp hareketi günlük hayata katmayı konuştuk.', 'Günlük hareket', 'Isınma ve soğuma', 'Rahat ayakkabı', 'Yavaş yavaş artırmak', '#A84300']].map(([name, summary, topic, a, b, c, color]) => ({ name, summary, topic, a, b, c, color }))
};
}
}
return Component;
});
