Filiz.define('Navbar', `
<div id="top" class="nvw">
<nav class="nv" aria-label="Ana menü">
<a href="index.html" aria-label="Filizadım ana sayfa" style="display:inline-block;position:relative;padding:14px 4px 10px;font:800 32px/1 Poppins,sans-serif;letter-spacing:-1px">
<span aria-hidden="true" style="color:var(--main,#C8102E)">F<span style="position:relative;display:inline-block">ı<svg width="26" height="22" viewBox="0 0 26 22" style="position:absolute;left:50%;top:-13px;margin-left:-13px"><path d="M13 20C3 20 0 12 1 6c8-1 13 4 12 14z" fill="#2E8B57"/><path d="M13 20c0-11 5-18 12-18 1 10-3 17-12 18z" fill="#6BBF59"/></svg></span>liz</span><span aria-hidden="true">adım</span>
<svg width="100%" height="12" viewBox="0 0 160 12" preserveAspectRatio="none" aria-hidden="true" style="position:absolute;left:0;bottom:0"><path d="M3 4Q70 14 157 3" fill="none" stroke="#FFB000" stroke-width="4" stroke-linecap="round"/></svg></a>
<button class="tg" type="button" onClick="{{toggle}}" aria-label="Menüyü aç veya kapat" aria-expanded="{{expanded}}"><svg width="26" height="26" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg></button>
<div class="{{cls}}"><a href="index.html">Ana Sayfa</a><a href="beslenme.html">Beslenme</a><a href="aktivite.html">Aktivite</a><a href="etkinlikler.html">Etkinlikler</a><a href="hakkimizda.html">Hakkımızda</a></div>
</nav>
</div>
`, (DCLogic) => {
class Component extends DCLogic {
state = { open: false };
renderVals() { const o = this.state.open; return { cls: o ? 'links open' : 'links', expanded: o ? 'true' : 'false', toggle: () => this.setState({ open: !o }) }; }
}
return Component;
});
