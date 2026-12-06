Filiz.define('Hakkimizda', `
<div style="background:var(--ground,#FFF9F7);color:#1F2430;font-family:Inter,sans-serif;line-height:1.6">
<dc-import name="Navbar" hint-size="100%,90px"></dc-import>
<header style="padding:72px 5%;background:var(--main,#C8102E);color:#FFFFFF"><h1 style="font-size:46px">Hakkımızda</h1><p style="font-size:18px">Sağlıklı alışkanlıkları ve gönüllülüğü yaygınlaştırmak için bir aradayız.</p></header>
<section style="padding:72px 5%;display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:32px">
<div><h2>Amacımız</h2><p>Dengeli beslenme ve düzenli hareket konusunda farkındalık oluşturmak.</p></div>
<div><h2>Neler yapıyoruz?</h2><p>Yürüyüşler, atölyeler ve söyleşiler planlıyoruz.</p></div>
</section>
<section style="padding:0 5% 72px;display:flex;flex-direction:column;gap:24px"><h2>Ekibimiz</h2>
<div class="cg" style="gap:24px">
<div style="padding:32px;border-radius:16px;background:#FBE9EB;text-align:center"><h3>[AD SOYAD]</h3><p>Kulüp Başkanı</p></div>
<div style="padding:32px;border-radius:16px;background:#E7F2EB;text-align:center"><h3>[AD SOYAD]</h3><p>Beslenme Sorumlusu</p></div>
<div style="padding:32px;border-radius:16px;background:#FDEEE2;text-align:center"><h3>[AD SOYAD]</h3><p>Aktivite Sorumlusu</p></div>
</div></section>
<dc-import name="IletisimAlani" hint-size="100%,700px"></dc-import>
<dc-import name="Footer" hint-size="100%,520px"></dc-import>
</div>
`, (DCLogic) => {
class Component extends DCLogic { renderVals() { return {}; } }
return Component;
});
