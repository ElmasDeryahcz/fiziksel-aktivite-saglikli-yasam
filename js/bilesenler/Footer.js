Filiz.define('Footer', `
<footer class="ft" style="background:var(--dark,#1F2430);color:#FFFFFF;font-family:Inter,sans-serif;font-size:15px;line-height:1.7">
<svg viewBox="0 0 1200 60" preserveAspectRatio="none" aria-hidden="true" style="display:block;width:100%;height:60px"><path d="M0 0H1200V20Q900 70 600 30T0 40Z" style="fill:var(--wave,var(--ground,#FFF9F7))"/></svg>
<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:40px;padding:56px 5%">
<div><div role="img" aria-label="Filizadım" style="display:inline-block;position:relative;padding:20px 4px 14px;font:800 46px/1 Poppins,sans-serif;letter-spacing:-1px"><span aria-hidden="true" style="color:#FFCB47">F<span style="position:relative;display:inline-block">ı<svg width="36" height="30" viewBox="0 0 26 22" style="position:absolute;left:50%;top:-18px;margin-left:-18px"><path d="M13 20C3 20 0 12 1 6c8-1 13 4 12 14z" fill="#4FA66A"/><path d="M13 20c0-11 5-18 12-18 1 10-3 17-12 18z" fill="#9BE08A"/></svg></span>liz</span><span aria-hidden="true">adım</span><svg width="100%" height="14" viewBox="0 0 160 12" preserveAspectRatio="none" aria-hidden="true" style="position:absolute;left:0;bottom:0"><path d="M3 4Q70 14 157 3" fill="none" stroke="#FFCB47" stroke-width="4" stroke-linecap="round"/></svg></div><p>Kulübümüzün sağlıklı beslenme ve hareket platformu. Küçük adımlar, kalıcı alışkanlıklar.</p></div>
<div><h2>Keşfet</h2><a href="index.html">Ana Sayfa</a><a href="beslenme.html">Sağlıklı Beslenme</a><a href="aktivite.html">Fiziksel Aktivite</a><a href="etkinlikler.html">Etkinlikler</a></div>
<div><h2>Kulüp</h2><a href="hakkimizda.html">Hakkımızda</a><a href="iletisim.html">İletişim</a><a href="iletisim.html">Gönüllü ol</a><a href="index.html#program">Programını oluştur</a></div>
<div><h2>Bize ulaş</h2><p>[E-POSTA ADRESİ]</p><p>[TELEFON]</p><p>[OKUL / KAMPÜS ADRESİ]</p><p>[SOSYAL MEDYA HESABI]</p></div>
</div>
<div style="padding:24px 5%;border-top:1px solid #4A5163">© 2026 Filizadım · Bu sitedeki bilgiler genel amaçlıdır, tıbbi tavsiye değildir.</div>
</footer>
<sc-if value="{{showFab}}"><a href="#top" onClick="{{up}}" aria-label="Sayfanın üstüne çık" style="position:fixed;right:20px;bottom:20px;z-index:40;width:56px;height:56px;border-radius:50%;background:var(--main,#C8102E);border:3px solid #FFFFFF;box-shadow:0 8px 20px rgba(0,0,0,.3);display:flex;align-items:center;justify-content:center"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 14l7-7 7 7"/></svg></a></sc-if>
<sc-if value="{{showFab}}"><div style="position:fixed;left:16px;bottom:20px;z-index:40;display:flex;flex-direction:column;gap:8px;align-items:flex-start;font:600 15px Inter,sans-serif;color:#1F2430">
<sc-if value="{{open}}"><div aria-hidden="true" onClick="{{shut}}" style="position:fixed;inset:0;z-index:0;cursor:pointer"></div><div style="position:relative;z-index:1;max-width:260px;padding:16px;border-radius:18px;background:#FFFFFF;box-shadow:0 8px 24px rgba(0,0,0,.25);display:flex;flex-direction:column;gap:10px"><div>Puan: {{points}} · Borç: {{debt}}</div><sc-if value="{{inDebt}}"><div style="font-weight:400">10 dakikalık görevi tamamla, 1 borcun silinsin.</div><button type="button" onClick="{{doTask}}" style="min-height:48px;border:0;border-radius:999px;background:var(--food,#1E6B45);color:#FFFFFF;font:inherit;cursor:pointer">Görevi yap</button><button type="button" onClick="{{payDebt}}" style="min-height:48px;border:2px solid #8F0B21;border-radius:999px;background:#FFFFFF;color:#8F0B21;font:inherit;cursor:pointer">50 puanla sildir</button></sc-if><div aria-live="polite" style="font-weight:400">{{note}}</div><a href="index.html" onClick="{{shop}}" style="color:var(--food,#1E6B45);min-height:44px;display:flex;align-items:center">Puan mağazasına git</a></div></sc-if>
<sc-if value="{{inDebt}}"><button type="button" onClick="{{info}}" style="min-height:48px;padding:0 18px;border-radius:999px;border:3px solid #FFFFFF;background:#8F0B21;color:#FFFFFF;font:inherit;box-shadow:0 8px 20px rgba(0,0,0,.3);cursor:pointer">Borç: {{debt}} görev</button></sc-if>
<button type="button" onClick="{{info}}" style="min-height:48px;padding:0 18px;border-radius:999px;border:3px solid #FFFFFF;background:#FFCB47;color:#1F2430;font:inherit;box-shadow:0 8px 20px rgba(0,0,0,.3);cursor:pointer">★ {{points}} puan</button>
</div></sc-if>
<sc-if value="{{tracking}}"><dc-import name="Takip" kind="walk" daily="{{true}}" on-close="{{stopTask}}" hint-size="100%,100%"></dc-import></sc-if>
`, (DCLogic) => {
class Component extends DCLogic {
state = { p: 0, d: 0, open: false, tracking: false, note: '', kb: false };
focusIn = (e) => { const t = e.target; if (t && /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName) && !/^(checkbox|radio|button|file)$/.test(t.type || '')) this.setState({ kb: true }); };
focusOut = () => { setTimeout(() => { const a = document.activeElement; if (!(a && /^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName))) this.setState({ kb: false }); }, 80); };
pay() {
let v = window.__filiz || { p: 0, d: 0 };
try { const s = localStorage.getItem('filiz'); if (s) v = JSON.parse(s); } catch (e) {}
if (v.p < 50) { this.setState({ note: (50 - v.p) + ' puan daha gerekiyor.' }); return; }
v = { ...v, p: v.p - 50, d: Math.max(0, v.d - 1) }; window.__filiz = v;
try { localStorage.setItem('filiz', JSON.stringify(v)); } catch (e) {}
this.setState({ note: '1 borç silindi.' }); this.sync();
}
componentDidMount() { document.addEventListener('focusin', this.focusIn); document.addEventListener('focusout', this.focusOut); this.sync(); this.t = setInterval(() => this.sync(), 700); }
componentWillUnmount() { clearInterval(this.t); document.removeEventListener('focusin', this.focusIn); document.removeEventListener('focusout', this.focusOut); }
goTo(id) { const el = document.getElementById(id); if (el) el.scrollIntoView({ behavior: 'smooth' }); return !!el; }
shop(e) {
this.setState({ open: false });
if (this.goTo('magaza')) { e.preventDefault(); return; }
window.__filizGo = '1'; try { localStorage.setItem('filiz-go', '1'); } catch (err) {}
}
sync() {
let v = window.__filiz;
try { const s = localStorage.getItem('filiz'); if (s) v = JSON.parse(s); } catch (e) {}
if (v && (v.p !== this.state.p || v.d !== this.state.d)) this.setState({ p: v.p, d: v.d });
}
renderVals() { const s = this.state; return { showFab: !s.kb, points: s.p, debt: s.d, inDebt: s.d > 0, open: s.open, info: () => this.setState({ open: !s.open, note: '' }), note: s.note, payDebt: () => this.pay(), tracking: s.tracking, doTask: () => this.setState({ tracking: true, open: false }), stopTask: () => this.setState({ tracking: false }), shut: () => this.setState({ open: false }), shop: (e) => this.shop(e), up: (e) => { if (this.goTo('top')) e.preventDefault(); } }; }
}
return Component;
});
