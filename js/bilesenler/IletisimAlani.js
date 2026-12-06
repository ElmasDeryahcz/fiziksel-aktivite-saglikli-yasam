Filiz.define('IletisimAlani', `
<section class="ia" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(320px,1fr));margin:0 5% 72px;border-radius:28px;overflow:hidden;box-shadow:0 20px 40px rgba(31,36,48,.1);font-family:Inter,sans-serif;color:#1F2430;line-height:1.6;background:#FDF7F8">
<div style="padding:48px 40px;color:#3E1824;background:linear-gradient(180deg,#B98A95 0%,#D4A3B1 55%,#F7DDE4 100%);display:flex;flex-direction:column;gap:28px">
<div><h3 style="font-size:20px">Telefon</h3><p style="display:flex;gap:12px;align-items:center;font-size:17px"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 4h4l2 5-2.500 1.500a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/></svg>[TELEFON]</p></div>
<div><h3 style="font-size:20px">E-posta</h3><p style="display:flex;gap:12px;align-items:center;font-size:17px"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 7 9-7"/></svg>[E-POSTA ADRESİ]</p></div>
<div><h3 style="font-size:20px">Buluşma yeri</h3><p style="display:flex;gap:12px;align-items:center;font-size:17px"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s7-6.500 7-12a7 7 0 0 0-14 0c0 5.500 7 12 7 12z"/><circle cx="12" cy="10" r="2.500"/></svg>[KULÜP ODASI / KAMPÜS]</p><p style="margin-top:4px;font-size:15px">Toplantı: [GÜN VE SAAT]</p></div>
<div><h3 style="font-size:20px;margin-bottom:12px">Bizi takip et</h3>
<div style="display:flex;gap:12px;flex-wrap:wrap">
<a class="soc" href="#" aria-label="Instagram"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.500" cy="6.500" r="1" fill="currentColor"/></svg></a>
<a class="soc" href="#" aria-label="Facebook"><svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M14 8V6.500c0-.8.3-1.200 1.300-1.200H17V2h-2.600C11.500 2 10 3.600 10 6v2H7.500v3.300H10V22h4V11.300h2.700L17 8z"/></svg></a>
<a class="soc" href="#" aria-label="X"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.500" stroke-linecap="round" aria-hidden="true"><path d="M4 4l16 16M20 4L4 20"/></svg></a>
<a class="soc" href="#" aria-label="LinkedIn"><svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M4 9h4v11H4zM6 3.500a2.300 2.300 0 1 1 0 4.600 2.300 2.300 0 0 1 0-4.600zM10 9h3.800v1.600c.6-1.100 2-1.900 3.700-1.900 3.500 0 4.500 2.200 4.500 5.300V20h-4v-5.300c0-1.400-.2-2.700-1.800-2.700s-2.200 1.200-2.200 2.700V20h-4z"/></svg></a>
</div></div>
</div>
<form style="padding:48px 40px;display:flex;flex-direction:column;gap:18px;background:#FDF7F8" onSubmit="{{send}}">
<h2 style="font-size:30px;color:#8C3A4C">Bize yaz</h2>
<div class="yz"><input id="ia-ad" type="text" autocomplete="name" placeholder=" " required><label for="ia-ad">Ad Soyad</label></div>
<div class="yz"><input id="ia-eposta" type="email" autocomplete="email" placeholder=" " required><label for="ia-eposta">E-posta</label></div>
<div class="yz"><input id="ia-konu" type="text" placeholder=" " required><label for="ia-konu">Konu</label></div>
<div class="yz"><textarea id="ia-mesaj" maxlength="150" placeholder=" " required></textarea><label for="ia-mesaj">Mesajın (en çok 150 karakter)</label></div>
<div style="display:flex;gap:14px;flex-wrap:wrap"><button class="go" type="submit">Mesajı gönder</button><button class="rs" type="reset" onClick="{{clear}}">Temizle</button></div>
<p aria-live="polite" style="color:#8C3A4C"><strong>{{note}}</strong></p>
</form>
</section>
`, (DCLogic) => {
class Component extends DCLogic {
state = { note: '' };
renderVals() { return { note: this.state.note, clear: () => this.setState({ note: '' }), send: (e) => { e.preventDefault(); this.setState({ note: 'Teşekkürler! Mesaj gönderimi henüz bağlı değil, şimdilik bize e-posta ile ulaş.' }); } }; }
}
return Component;
});
