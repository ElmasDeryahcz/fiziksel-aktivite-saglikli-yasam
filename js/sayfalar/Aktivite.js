Filiz.define('Aktivite', `
<div style="background:var(--ground,#FFF9F7);color:#1F2430;font-family:Inter,sans-serif;line-height:1.6;overflow:hidden">
<dc-import name="Navbar" hint-size="100%,90px"></dc-import>
<header style="padding:64px 5%;background:var(--move,#A84300);color:#FFFFFF"><h1 style="font-size:52px">Fiziksel Aktivite</h1><p style="font-size:19px">Her hareket sayılır. Sevdiğin bir şeyle başla.</p></header>
<section class="cg" style="padding:64px 5%;gap:28px">
<article class="act" style="min-height:340px;box-sizing:border-box;padding:32px;border-radius:32px 100px 32px 32px;background:var(--move,#A84300);color:#FFFFFF;display:flex;flex-direction:column;justify-content:space-between;gap:20px"><svg width="110" height="110" viewBox="0 0 72 72" fill="none" stroke="#FFFFFF" stroke-width="5" stroke-linecap="round" aria-hidden="true"><circle cx="40" cy="12" r="7"/><path d="M38 24l-6 20 12 9-2 15M32 44l-10 18M37 28l14 12M36 27l-16 9"/></svg><div><h3 style="font-size:30px">Tempolu yürüyüş</h3><p>Konuşabileceğin ama şarkı söylemekte zorlanacağın bir tempo.</p><p><strong>Başlangıç: 20 dk</strong></p><button class="go" type="button" onClick="{{walk}}">Başla: kronometre ve adım</button></div></article>
<article class="act" style="min-height:340px;box-sizing:border-box;padding:32px;border-radius:100px 32px 32px 32px;background:#1F2430;color:#FFFFFF;display:flex;flex-direction:column;justify-content:space-between;gap:20px"><svg width="110" height="110" viewBox="0 0 72 72" fill="none" stroke="#FFCB47" stroke-width="7" stroke-linecap="round" aria-hidden="true"><path d="M8 26v20M18 18v36M54 18v36M64 26v20M18 36h36"/></svg><div><h3 style="font-size:30px">Güçlendirme</h3><p>Squat ve duvar şınavı; yetişkinler için haftada en az 2 gün.</p><p><strong>Başlangıç: 10 dk</strong></p><button class="go" type="button" onClick="{{strength}}">Başla: tekrar say</button></div></article>
<article class="act" style="min-height:340px;box-sizing:border-box;padding:32px;border-radius:32px 32px 100px 32px;background:var(--food,#1E6B45);color:#FFFFFF;display:flex;flex-direction:column;justify-content:space-between;gap:20px"><svg width="110" height="110" viewBox="0 0 72 72" fill="none" stroke="#FFFFFF" stroke-width="4" aria-hidden="true"><circle cx="36" cy="36" r="30"/><path d="M6 36h60M36 6v60M15 15q22 21 0 42M57 15q-22 21 0 42"/></svg><div><h3 style="font-size:30px">Takım oyunları</h3><p>Voleybol, basketbol ve futbolla eğlenerek hareket et.</p><p><strong>Başlangıç: 30 dk</strong></p><button class="go" type="button" onClick="{{team}}">Oyununu seç</button></div></article>
<article class="act" style="min-height:340px;box-sizing:border-box;padding:32px;border-radius:32px 32px 32px 100px;background:#0B5C8C;color:#FFFFFF;display:flex;flex-direction:column;justify-content:space-between;gap:20px"><svg width="110" height="110" viewBox="0 0 72 72" fill="none" stroke="#FFFFFF" stroke-width="5" stroke-linecap="round" aria-hidden="true"><path d="M6 44q15-14 30 0t30 0M6 58q15-14 30 0t30 0M22 28l18-10 12 14"/><circle cx="55" cy="16" r="6"/></svg><div><h3 style="font-size:30px">Yüzme</h3><p>Tüm vücudu çalıştırır, eklemlere naziktir.</p><p><strong>Başlangıç: 20 dk</strong></p><button class="go" type="button" onClick="{{swim}}">Başla: süre ve boy say</button></div></article>
<article class="act" style="min-height:340px;box-sizing:border-box;padding:32px;border-radius:32px 100px 32px 32px;background:#5A32A3;color:#FFFFFF;display:flex;flex-direction:column;justify-content:space-between;gap:20px"><svg width="110" height="110" viewBox="0 0 72 72" fill="none" stroke="#FFFFFF" stroke-width="5" aria-hidden="true"><path d="M28 54V18l28-8v36"/><circle cx="20" cy="54" r="8"/><circle cx="48" cy="46" r="8"/></svg><div><h3 style="font-size:30px">Dans</h3><p>Sevdiğin müzikle ritim tut.</p><p><strong>Başlangıç: 15 dk</strong></p><button class="go" type="button" onClick="{{dance}}">Müzikle başla</button></div></article>
<article class="act" style="min-height:340px;box-sizing:border-box;padding:32px;border-radius:100px 32px 32px 32px;background:#9E2F5C;color:#FFFFFF;display:flex;flex-direction:column;justify-content:space-between;gap:20px"><svg width="110" height="110" viewBox="0 0 72 72" fill="none" stroke="#FFFFFF" stroke-width="5" stroke-linecap="round" aria-hidden="true"><circle cx="36" cy="14" r="7"/><path d="M36 24v18M10 28q26 14 52 0M14 62q22-32 44 0"/></svg><div><h3 style="font-size:30px">Yoga ve esneme</h3><p>Nefesine odaklan, zorlamadan uygula.</p><p><strong>Başlangıç: 10 dk</strong></p><button class="go" type="button" onClick="{{yoga}}">Nefes ve duruşlar</button></div></article>
</section>
<section style="margin:0 5%;padding:44px;border-radius:28px;background:#FFF1CC"><h2>Haftalık hedef</h2><p style="font-size:20px">Dünya Sağlık Örgütü'ne göre yetişkinler haftada 150–300 dakika orta şiddette aktivite yapmalı. 5–17 yaş için öneri günde ortalama 60 dakikadır.</p></section>
<section style="padding:64px 5%;display:flex;flex-direction:column;gap:16px"><h2>Örnek hafta (yeni başlayan yetişkin)</h2>
<div class="cg" style="gap:20px">
<div class="act" style="padding:24px;border-radius:20px;background:#FFFFFF;border-top:10px solid var(--move,#A84300)"><h3>Pazartesi</h3><p>30 dk yürüyüş</p></div>
<div class="act" style="padding:24px;border-radius:20px;background:#FFFFFF;border-top:10px solid #1F2430"><h3>Çarşamba</h3><p>20 dk güçlendirme</p></div>
<div class="act" style="padding:24px;border-radius:20px;background:#FFFFFF;border-top:10px solid #0B5C8C"><h3>Cuma</h3><p>30 dk bisiklet veya dans</p></div>
<div class="act" style="padding:24px;border-radius:20px;background:#FFFFFF;border-top:10px solid var(--food,#1E6B45)"><h3>Hafta sonu</h3><p>Takım oyunu, güçlendirme ve esneme</p></div></div>
<p>Süreyi yavaşça artır. Sağlık sorunun varsa önce doktoruna danış.</p></section>
<dc-import name="Footer" hint-size="100%,520px"></dc-import>
<sc-for list="{{open}}" as="o" hint-placeholder-count="0"><dc-import name="Takip" kind="{{o.kind}}" on-close="{{close}}" hint-size="100%,100%"></dc-import></sc-for>
</div>
`, (DCLogic) => {
class Component extends DCLogic {
state = { kind: '' };
renderVals() {
const go = (kind) => () => this.setState({ kind });
return { walk: go('walk'), strength: go('strength'), team: go('team'), swim: go('swim'), dance: go('dance'), yoga: go('yoga'), close: go(''), open: this.state.kind ? [{ kind: this.state.kind }] : [] };
}
}
return Component;
});
