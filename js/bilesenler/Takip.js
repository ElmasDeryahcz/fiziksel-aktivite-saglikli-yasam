Filiz.define('Takip', `
<div class="tk" style="position:fixed;inset:0;z-index:60;overflow:auto;background:{{color}};font-family:Inter,sans-serif;color:#1F2430;line-height:1.5;padding:20px;box-sizing:border-box">
<div role="dialog" aria-modal="true" aria-label="{{title}}" style="max-width:620px;margin:0 auto;padding:28px;border-radius:32px;background:#FFFFFF;display:flex;flex-direction:column;gap:18px;text-align:center">
<div><button type="button" onClick="{{close}}" style="border:2px solid #1F2430;border-radius:999px;background:#FFFFFF;color:#1F2430;padding:0 20px">Kapat</button></div>
<h2 style="font-size:30px">{{title}}</h2><p>{{hint}}</p>
<p aria-label="Kronometre" style="font:800 68px/1 Poppins,sans-serif">{{clock}}</p>
<div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap"><button type="button" onClick="{{toggle}}" style="border:0;border-radius:999px;background:#1F2430;color:#FFFFFF;padding:0 32px">{{runLabel}}</button><button type="button" onClick="{{reset}}" style="border:2px solid #1F2430;border-radius:999px;background:#FFFFFF;color:#1F2430;padding:0 24px">Sıfırla</button></div>
<sc-if value="{{isWalk}}"><div style="padding:18px;border-radius:20px;background:#FFF1CC"><h3>Adım: {{steps}}</h3><p style="font-size:14px">Telefon hareket sensörüne izin verirse adımlar yaklaşık sayılır. Sayılmıyorsa elle ekle.</p><button type="button" onClick="{{addSteps}}" style="border:0;border-radius:12px;background:#FFCB47;padding:0 20px">+100 adım ekle</button></div></sc-if>
<sc-if value="{{isStrength}}"><div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px"><button type="button" onClick="{{addSquat}}" style="height:130px;border:0;border-radius:20px;background:#FFE0C7">Squat<br><span style="font-size:42px">{{squat}}</span><br>dokun, say</button><button type="button" onClick="{{addPush}}" style="height:130px;border:0;border-radius:20px;background:#D3ECF8">Duvar şınavı<br><span style="font-size:42px">{{push}}</span><br>dokun, say</button></div></sc-if>
<sc-if value="{{isTeam}}"><div style="display:flex;flex-direction:column;gap:12px"><h3>Oyununu seç</h3><div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:center"><sc-for list="{{sports}}" as="s"><button type="button" onClick="{{s.pick}}" aria-pressed="{{s.on}}" style="border:2px solid #1E6B45;border-radius:12px;background:{{s.bg}};color:{{s.fg}};padding:0 20px">{{s.label}}</button></sc-for></div></div></sc-if>
<sc-if value="{{isSwim}}"><div style="padding:18px;border-radius:20px;background:#D3ECF8"><h3>Havuz boyu: {{laps}}</h3><button type="button" onClick="{{addLap}}" style="border:0;border-radius:12px;background:#0B5C8C;color:#FFFFFF;padding:0 20px">+1 boy</button><p style="font-size:14px">Cankurtaran bulunan yerde yüz. Telefonu suya sokma; boyları molada ekle.</p></div></sc-if>
<sc-if value="{{isDance}}"><div style="padding:18px;border-radius:20px;background:#E4DCF7;display:flex;flex-direction:column;gap:12px;align-items:center"><input id="song" class="sr" type="file" accept="audio/*" onChange="{{pickSong}}"><label for="song" class="pick">♪ Şarkı seç</label><p style="font-size:14px">{{songName}}</p><sc-if value="{{hasSong}}"><audio controls="{{true}}" src="{{song}}" style="width:100%"></audio></sc-if><button type="button" onClick="{{beat}}" style="border:0;border-radius:12px;background:#5A32A3;color:#FFFFFF;padding:0 20px">{{beatLabel}}</button></div></sc-if>
<sc-if value="{{isYoga}}"><div style="padding:24px;border-radius:20px;background:#E7F2EB;display:flex;flex-direction:column;gap:20px;align-items:center"><h3>{{pose}}</h3><div class="breath" aria-hidden="true" style="width:70px;height:70px;border-radius:50%;background:#4FA66A;margin:18px"></div><p>Daire büyürken nefes al, küçülürken ver. Her duruş 30 saniye.</p></div></sc-if>
<sc-if value="{{hasList}}"><div style="text-align:left"><h3>{{listTitle}}</h3><sc-for list="{{list}}" as="l"><label style="display:flex;gap:10px;align-items:center;min-height:44px"><input type="checkbox" style="width:22px;height:22px">{{l.text}}</label></sc-for></div></sc-if>
<button type="button" onClick="{{finish}}" style="border:0;border-radius:999px;background:#1E6B45;color:#FFFFFF">Bitir ve puanımı al</button>
<p aria-live="polite"><strong>{{message}}</strong></p>
</div>
</div>
`, (DCLogic) => {
class Component extends DCLogic {
state = { base: 0, since: 0, now: 0, steps: 0, squat: 0, push: 0, laps: 0, sport: 0, song: '', beat: false, message: '', paid: false };
componentDidMount() {
this.t = setInterval(() => { if (this.state.since) this.setState({ now: Date.now() }); }, 250);
this.last = 0;
this.motion = (e) => { const a = e.accelerationIncludingGravity; if (!a || !this.state.since) return; const m = Math.hypot(a.x || 0, a.y || 0, a.z || 0); const n = Date.now(); if (m > 12.5 && n - this.last > 350) { this.last = n; this.setState({ steps: this.state.steps + 1 }); } };
window.addEventListener('devicemotion', this.motion);
}
componentWillUnmount() { clearInterval(this.t); clearInterval(this.b); window.removeEventListener('devicemotion', this.motion); if (this.ctx) this.ctx.close(); }
seconds() { const s = this.state; return Math.floor((s.base + (s.since ? Date.now() - s.since : 0)) / 1000); }
read() { try { const v = localStorage.getItem('filiz'); if (v) return JSON.parse(v); } catch (e) {} return window.__filiz || { p: 0, d: 0 }; }
write(v) { window.__filiz = v; try { localStorage.setItem('filiz', JSON.stringify(v)); } catch (e) {} }
toggleRun() {
const s = this.state;
if (s.since) { this.setState({ base: s.base + Date.now() - s.since, since: 0 }); return; }
if (this.props.kind === 'walk' && window.DeviceMotionEvent && DeviceMotionEvent.requestPermission) DeviceMotionEvent.requestPermission().catch(() => {});
this.setState({ since: Date.now(), now: Date.now(), message: '' });
}
toggleBeat() {
if (this.state.beat) { clearInterval(this.b); this.setState({ beat: false }); return; }
const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
this.ctx = this.ctx || new AC();
this.b = setInterval(() => { const o = this.ctx.createOscillator(), g = this.ctx.createGain(); o.frequency.value = 140; g.gain.setValueAtTime(0.4, this.ctx.currentTime); g.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.15); o.connect(g); g.connect(this.ctx.destination); o.start(); o.stop(this.ctx.currentTime + 0.16); }, 500);
this.setState({ beat: true });
}
finish() {
const sec = this.seconds(), mins = Math.floor(sec / 60);
if (this.state.paid) { this.setState({ message: 'Bu tur için puan aldın. Yeni tur için Sıfırla.' }); return; }
if (mins < 1) { this.setState({ message: 'Puan için en az 1 dakika çalış.' }); return; }
const v = { ...this.read() }; let gain = mins * 2; let extra = '';
if (this.props.daily && sec >= 600) { gain += 20; extra = ' Günlük görev tamam!'; if (v.d > 0) { v.d -= 1; extra += ' 1 borcun silindi.'; } }
v.p += gain; this.write(v);
this.setState({ paid: true, base: sec * 1000, since: 0, message: '+' + gain + ' puan kazandın.' + extra });
}
renderVals() {
const s = this.state, k = this.props.kind ?? 'walk', sec = this.seconds();
const info = {
walk: ['Yürüyüş ve koşu', 'Rahat bir tempoyla başla.', '#FFE0C7', 'Isınma', ['Ayak bileği çevirme', 'Yavaş yürüyüş', 'Bacak sallama']],
strength: ['Güçlendirme', 'Sırtını düz tut, ağrı olursa dur.', '#F7D9CF', 'Hedef', ['2 set squat', '2 set duvar şınavı', 'Setler arasında dinlen']],
team: ['Takım oyunları', 'Oyundan önce ısın.', '#CDEBD6', 'Isınma hareketleri', null],
swim: ['Yüzme', 'Süreni tut, boylarını say.', '#BFE4F5', 'Havuza girmeden', ['Omuz çevirme', 'Kol açma', 'Hafif esneme']],
dance: ['Dans', 'Müziğini aç ve kronometreyi başlat.', '#E4DCF7', '', []],
yoga: ['Yoga ve esneme', 'Zorlamadan, nefesinle ilerle.', '#E7F2EB', '', []]
}[k];
const sports = [['Voleybol', ['Omuz ve bilek çevirme', 'Yana adımlar', 'Hafif sıçrama']], ['Basketbol', ['Hafif koşu', 'Ayak bileği çevirme', 'Top sürme']], ['Futbol', ['Hafif koşu', 'Diz çekme', 'Kısa paslar']]];
const list = k === 'team' ? sports[s.sport][1] : info[4];
const poses = ['Dağ duruşu', 'Öne eğilme', 'Kedi ve inek', 'Çocuk duruşu', 'Omuz esnetme'];
return {
title: info[0], hint: info[1], color: info[2], listTitle: info[3], hasList: list.length > 0, list: list.map((text) => ({ text })),
clock: String(Math.floor(sec / 60)).padStart(2, '0') + ':' + String(sec % 60).padStart(2, '0'),
runLabel: s.since ? 'Durdur' : 'Başlat', toggle: () => this.toggleRun(),
reset: () => this.setState({ base: 0, since: 0, steps: 0, squat: 0, push: 0, laps: 0, paid: false, message: '' }),
close: () => { if (this.props.onClose) this.props.onClose(); },
isWalk: k === 'walk', isStrength: k === 'strength', isTeam: k === 'team', isSwim: k === 'swim', isDance: k === 'dance', isYoga: k === 'yoga',
steps: s.steps, addSteps: () => this.setState({ steps: s.steps + 100 }),
squat: s.squat, addSquat: () => this.setState({ squat: s.squat + 1 }), push: s.push, addPush: () => this.setState({ push: s.push + 1 }),
laps: s.laps, addLap: () => this.setState({ laps: s.laps + 1 }),
sports: sports.map((x, n) => ({ label: x[0], on: n === s.sport ? 'true' : 'false', bg: n === s.sport ? '#1E6B45' : '#FFFFFF', fg: n === s.sport ? '#FFFFFF' : '#1E6B45', pick: () => this.setState({ sport: n }) })),
songName: s.songName || 'Telefonundan veya bilgisayarından bir müzik dosyası seç.', song: s.song, hasSong: !!s.song, pickSong: (e) => { const f = e.target.files && e.target.files[0]; if (f) this.setState({ song: URL.createObjectURL(f), songName: f.name }); },
beat: () => this.toggleBeat(), beatLabel: s.beat ? 'Ritmi durdur' : 'Hazır ritmi çal',
pose: poses[Math.floor(sec / 30) % poses.length], message: s.message, finish: () => this.finish()
};
}
}
return Component;
});
