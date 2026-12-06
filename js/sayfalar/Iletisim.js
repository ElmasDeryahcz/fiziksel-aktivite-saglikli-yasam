Filiz.define('Iletisim', `
<div style="background:var(--ground,#FFF9F7);color:#1F2430;font-family:Inter,sans-serif;line-height:1.6">
<dc-import name="Navbar" hint-size="100%,90px"></dc-import>
<header style="padding:64px 5% 40px"><h1 style="font-size:46px;color:var(--main,#C8102E)">İletişim</h1><p>Soruların ve gönüllülük başvurun için bize yaz.</p></header>
<dc-import name="IletisimAlani" hint-size="100%,700px"></dc-import>
<dc-import name="Footer" hint-size="100%,520px"></dc-import>
</div>
`, (DCLogic) => {
class Component extends DCLogic { renderVals() { return {}; } }
return Component;
});
