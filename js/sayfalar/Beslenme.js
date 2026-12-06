Filiz.define('Beslenme', `
<div style="background:var(--ground,#FFF9F7);color:#1F2430;font-family:Inter,sans-serif;line-height:1.6;overflow:hidden">
<dc-import name="Navbar" hint-size="100%,90px"></dc-import>
<header style="padding:64px 5%;background:var(--food,#1E6B45);color:#FFFFFF"><h1 style="font-size:52px">Sağlıklı Beslenme</h1><p style="font-size:19px">Her güne bir dengeli tabak. Gününü seç, ilham al.</p></header>
<section style="padding:56px 5%;display:flex;flex-direction:column;gap:28px">
<h2 style="font-size:36px">Haftanın tabakları</h2>
<div role="group" aria-label="Gün seç" style="display:flex;flex-wrap:wrap;gap:10px"><sc-for list="{{tabs}}" as="t" hint-placeholder-count="7"><button class="day" type="button" onClick="{{t.pick}}" aria-pressed="{{t.on}}" style="min-height:48px;padding:0 20px;border-radius:14px;border:2px solid var(--food,#1E6B45);background:{{t.bg}};color:{{t.fg}};font-weight:600">{{t.label}}</button></sc-for></div>
<div style="display:flex;flex-wrap:wrap;gap:40px;align-items:center;padding:36px;border-radius:36px;background:#E7F2EB">
<div style="flex:1 1 300px;display:flex;gap:16px;align-items:flex-end;justify-content:center">
<sc-for list="{{plate}}" as="pl" hint-placeholder-count="1"><div class="pop" role="img" aria-label="{{ratio}}" style="flex:1 1 220px;max-width:360px;aspect-ratio:1;box-sizing:border-box;padding:18px;border-radius:50%;background:#FFFFFF;box-shadow:0 16px 32px rgba(31,36,48,.18)"><div style="position:relative;width:100%;height:100%;border-radius:50%;background:{{pie}}"><sc-for list="{{foods}}" as="f"><span aria-hidden="true" style="position:absolute;left:{{f.x}};top:{{f.y}};width:{{f.w}};height:{{f.h}};transform:translate(-50%,-50%) rotate({{f.r}});border-radius:{{f.shape}};background:{{f.color}};box-shadow:0 3px 0 rgba(0,0,0,.2)"></span></sc-for></div></div></sc-for>
<div style="flex:none;text-align:center"><svg width="90" height="140" viewBox="0 0 90 140" role="img" aria-label="İçecek bardağı"><path d="M12 8h66l-9 124H21z" fill="#FFFFFF" stroke="#4DA8DA" stroke-width="5" stroke-linejoin="round"/><path d="M18 44q14-10 28 0t26 0l-6 82H24z" style="fill:{{liquid}}"/><path d="M26 20l5 90" stroke="#BFE4F5" stroke-width="6" stroke-linecap="round"/></svg><div style="font-weight:600">{{drink}}</div></div>
</div>
<div style="flex:1 1 300px;display:flex;flex-direction:column;gap:12px"><h3 style="font-size:30px;color:var(--food,#1E6B45)">{{title}}</h3><p>{{ratio}}</p><sc-for list="{{parts}}" as="p" hint-placeholder-count="4"><div class="meal" style="padding:16px 20px;border-radius:16px;background:#FFFFFF;border-left:12px solid {{p.color}}"><strong>{{p.group}}</strong><br>{{p.food}}</div></sc-for></div>
</div>
</section>
<section style="padding:0 5% 64px;display:flex;flex-direction:column;gap:28px"><h2 style="font-size:36px">{{mealTitle}}</h2><p>Yukarıdan gün değiştirince öğünler de değişir.</p>
<div class="cg" style="gap:24px"><sc-for list="{{meals}}" as="m" hint-placeholder-count="6"><article class="meal" style="border-radius:28px;overflow:hidden;background:#FFFFFF;box-shadow:0 8px 24px rgba(31,36,48,.1)"><div style="padding:24px;background:{{m.color}};color:#FFFFFF"><p style="font-weight:600">{{m.time}}</p><h3 style="font-size:28px">{{m.name}}</h3></div><ul style="margin:0;padding:20px 24px 24px 44px"><li>{{m.a}}</li><li>{{m.b}}</li><li>{{m.c}}</li></ul></article></sc-for></div></section>
<section style="margin:0 5% 56px;padding:40px;border-radius:28px;background:#FFF1CC"><h2>Biliyor muydun?</h2><p style="font-size:20px">Dünya Sağlık Örgütü, yetişkinlere günde en az 400 gram sebze ve meyve öneriyor.</p></section>
<p style="padding:0 5% 48px">Tabak oranları çeşitlilik için örnektir; genel öneri, tabağın yaklaşık yarısının sebze ve meyve olmasıdır. Alerjin veya sağlık sorunun varsa bir diyetisyene danış.</p>
<dc-import name="Footer" hint-size="100%,520px"></dc-import>
</div>
`, (DCLogic) => {
class Component extends DCLogic {
state = { d: 0 };
renderVals() {
const d = this.state.d;
const days = [
['Pazartesi', 'Mevsim salata ve elma', 'Bulgur pilavı', 'Mercimek köftesi', 'Ayran'],
['Salı', 'Zeytinyağlı taze fasulye', 'Tam buğday ekmeği', 'Izgara tavuk', 'Portakal suyu'],
['Çarşamba', 'Ispanak yemeği ve portakal', 'Tam buğday makarna', 'Nohut', 'Su'],
['Perşembe', 'Roka salatası', 'Bulgur', 'Fırında balık', 'Süt'],
['Cuma', 'Közlenmiş sebzeler', 'Tam buğday ekmeği', 'Kuru fasulye', 'Limonata'],
['Cumartesi', 'Domates, salatalık, biber', 'Yulaf veya tam ekmek', 'Yumurta', 'Portakal suyu'],
['Pazar', 'Sebze çorbası ve meyve', 'Esmer pirinç', 'Izgara köfte', 'Ayran']];
const cur = days[d];
const ratios = [[50, 25, 25], [45, 30, 25], [40, 35, 25], [45, 20, 35], [30, 25, 45], [40, 30, 30], [35, 40, 25]];
const [v, g, p] = ratios[d];
const menus = [
['Peynir, domates, tam ekmek', 'Elma ve fındık', 'Mercimek köftesi ve salata', 'Yoğurt ve yulaf', 'Sebze yemeği ve bulgur'],
['Yulaf, süt, muz', 'Havuç dilimleri', 'Izgara tavuk ve salata', 'Ayran ve leblebi', 'Taze fasulye ve yoğurt'],
['Menemen ve tam ekmek', 'Portakal', 'Nohutlu makarna', 'Ceviz ve kuru kayısı', 'Ispanak ve yoğurt'],
['Lor peyniri ve yeşillik', 'Armut', 'Balık ve roka', 'Süt ve yulaf', 'Mercimek çorbası'],
['Haşlanmış yumurta ve zeytin', 'Yoğurt', 'Kuru fasulye ve salata', 'Mevsim meyvesi', 'Izgara tavuk ve közlenmiş sebze'],
['Sebzeli omlet', 'Çilek veya mandalina', 'Ev yapımı dürüm ve ayran', 'Tuzsuz kuruyemiş', 'Sebze çorbası ve peynir'],
['Aile kahvaltısı: yumurta, peynir, söğüş', 'Meyve tabağı', 'Izgara köfte ve pilav', 'Sütlü yulaf', 'Zeytinyağlı sebze']];
const names = [['Sabah', 'Kahvaltı', '#A84300'], ['Kuşluk', 'Ara öğün', '#9E2F5C'], ['Öğle', 'Öğle yemeği', '#1E6B45'], ['İkindi', 'Enerji molası', '#5A32A3'], ['Akşam', 'Akşam yemeği', '#0B5C8C']];
return {
pie: 'conic-gradient(#D8634C 0% ' + p + '%, #E6A93A ' + p + '% ' + (p + g) + '%, #4FA66A ' + (p + g) + '% 100%)',
ratio: 'Sebze ve meyve %' + v + ' · Tahıl %' + g + ' · Protein %' + p,
drink: cur[4],
liquid: { 'Su': '#8FD0EE', 'Portakal suyu': '#F59B2D', 'Ayran': '#F4F1E6', 'Süt': '#FFF3D6', 'Limonata': '#FFE45C' }[cur[4]],
foods: [[0, p, '#8A4B32', '44px', '30px', '45%', 3], [p, p + g, '#FFF0C2', '20px', '13px', '50%', 6], [p + g, 100, '#1F6B3A', '30px', '30px', '60% 20%', 6]].flatMap(([from, to, color, w, h, shape, count], k) => Array.from({ length: count }, (_, i) => { const a = (from + (to - from) * (i + 0.5) / count) / 100 * 2 * Math.PI; const rad = i % 2 ? 22 : 36; return { x: (50 + rad * Math.sin(a)) + '%', y: (50 - rad * Math.cos(a)) + '%', w, h, shape, color: k === 2 && i % 3 === 1 ? '#E8412C' : color, r: (i * 47) + 'deg' }; })),
mealTitle: cur[0] + ' öğünleri',
tabs: days.map((x, n) => ({ label: x[0], on: n === d ? 'true' : 'false', bg: n === d ? '#1E6B45' : '#FFFFFF', fg: n === d ? '#FFFFFF' : '#1E6B45', pick: () => this.setState({ d: n }) })),
plate: [{ id: d }], title: cur[0] + ' tabağı',
parts: [['Sebze ve meyve', cur[1], '#4FA66A'], ['Tahıl', cur[2], '#E6A93A'], ['Protein', cur[3], '#D8634C'], ['İçecek', { 'Su': 'Bir bardak su', 'Portakal suyu': 'El ile sıkılmış portakal suyu', 'Ayran': 'Bir bardak ayran', 'Süt': 'Bir bardak süt', 'Limonata': 'Ev yapımı, az şekerli limonata' }[cur[4]], '#4DA8DA']].map(([group, food, color]) => ({ group, food, color })),
meals: names.map(([time, name, color], n) => ({ time, name, color, a: menus[d][n], b: 'Yanında su', c: n % 2 ? 'Küçük bir mola ver' : 'Yavaş ye, tadını çıkar' })).concat([{ time: 'Gün boyu', name: 'Su düzeni', color: '#1F2430', a: 'Şişeni yanında taşı', b: 'Şekerli içecek yerine su', c: 'Sıcak havada daha sık iç' }])
};
}
}
return Component;
});
