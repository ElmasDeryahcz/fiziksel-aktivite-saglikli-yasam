Filiz.define('Main', `
<div ref="{{root}}" style="background:var(--ground,#FFF9F7);color:#1F2430;font-family:Inter,sans-serif;line-height:1.6;overflow:hidden">
<dc-import name="Navbar" hint-size="100%,90px"></dc-import>

<div style="display:flex;justify-content:center;padding:18px 5%">
<div role="group" aria-label="Boya paletinden site rengini seç" style="display:flex;flex-wrap:wrap;gap:14px;align-items:center;justify-content:center;padding:18px 34px;border-radius:60% 40% 55% 45% / 60% 55% 45% 40%;background:#E9CDA2;box-shadow:inset 0 -6px 0 #CFAE7C,0 10px 24px rgba(31,36,48,.18)">
<strong style="font-family:Poppins,sans-serif">Siteni boya</strong>
<sc-for list="{{pals}}" as="p" hint-placeholder-count="6"><button class="btn" type="button" onClick="{{p.pick}}" aria-pressed="{{p.on}}" aria-label="{{p.name}}" style="width:50px;height:50px;border-radius:48% 52% 60% 40% / 55% 45% 55% 45%;border:5px solid {{p.ring}};background:{{p.main}};color:#FFFFFF;font-size:20px">{{p.mark}}</button></sc-for>
<span aria-live="polite" style="font-weight:600;min-width:90px">{{palName}}</span>
</div></div>

<header aria-roledescription="slider" style="background:{{bg}};color:#FFFFFF;padding:56px 5% 24px;transition:background .8s">
<sc-if value="{{s0}}" hint-placeholder-val="{{true}}"><div class="slide" style="display:flex;flex-wrap:wrap;gap:40px;align-items:center;min-height:420px">
<div style="flex:1 1 400px;display:flex;flex-direction:column;gap:24px;align-items:flex-start"><h1 style="font-size:clamp(36px,5vw,62px);font-weight:800">Harekete geç, iyiliği büyüt!</h1><p style="font-size:20px">Kendi haftalık programını oluştur, bizimle uygulamaya başla.</p><a class="h-ghost" href="#program" style="--c:#8F0B21;padding:14px 30px;border-radius:999px;background:#FFFFFF;color:#1F2430">Programımı oluştur</a></div>
<svg class="float" viewBox="0 0 400 320" role="img" aria-label="Güneş altında koşan kişi çizimi" style="flex:1 1 300px;max-width:540px;width:100%"><circle cx="200" cy="160" r="150" fill="#FFFFFF" opacity=".14"/><circle class="pulse" cx="310" cy="70" r="38" fill="#FFCB47"/><path d="M40 270Q160 220 260 262T380 250" stroke="#FFFFFF" stroke-width="10" fill="none" stroke-linecap="round"/><g stroke="#FFFFFF" stroke-width="22" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M205 105L180 175L225 205L215 255"/><path d="M180 175L145 220L100 215"/><path d="M198 120L150 130L130 165"/><path d="M200 120L235 155L275 140"/></g><circle cx="224" cy="70" r="25" fill="#FFFFFF"/></svg>
</div></sc-if>
<sc-if value="{{s1}}" hint-placeholder-val="{{false}}"><div class="slide" style="display:flex;flex-wrap:wrap;gap:40px;align-items:center;min-height:420px">
<div style="flex:1 1 400px;display:flex;flex-direction:column;gap:24px;align-items:flex-start"><h2 style="font-size:clamp(36px,5vw,62px);font-weight:800">Tabağında renk, gününde enerji</h2><p style="font-size:20px">Dengeli beslenmeyi kolay ve keyifli adımlarla keşfet.</p><a class="h-ghost" href="beslenme.html" style="--c:#124A2F;padding:14px 30px;border-radius:999px;background:#FFFFFF;color:#1F2430">Beslenme rehberi</a></div>
<svg viewBox="0 0 480 400" role="img" aria-label="Renkli tabak ve meyveler çizimi" style="flex:1 1 300px;max-width:540px;width:100%"><circle cx="240" cy="200" r="190" fill="#FFFFFF" opacity=".12"/><circle cx="240" cy="205" r="150" fill="#FFFFFF"/><circle cx="240" cy="205" r="122" fill="#F1EEE8"/><g fill="#4FA66A"><circle cx="180" cy="165" r="32"/><circle cx="215" cy="140" r="28"/><circle cx="160" cy="205" r="24"/></g><g fill="#E8553E"><circle cx="290" cy="155" r="30"/><circle cx="318" cy="200" r="24"/></g><path d="M165 245q50 70 110 35l-35-65z" fill="#E6A93A"/><ellipse cx="300" cy="260" rx="38" ry="28" fill="#FFFFFF" stroke="#E6DFD2" stroke-width="4"/><circle cx="300" cy="260" r="13" fill="#FFB000"/><g class="float"><circle cx="75" cy="105" r="40" fill="#F59B2D"/><circle cx="75" cy="105" r="30" fill="#FFD08A"/><path d="M75 75v60M45 105h60" stroke="#F59B2D" stroke-width="4"/></g><g class="float2"><circle cx="405" cy="105" r="42" fill="#E8553E"/><path d="M405 65q0-28 24-34" stroke="#BFE8CB" stroke-width="7" fill="none"/></g></svg>
</div></sc-if>
<sc-if value="{{s2}}" hint-placeholder-val="{{false}}"><div class="slide" style="display:flex;flex-wrap:wrap;gap:40px;align-items:center;min-height:420px">
<div style="flex:1 1 400px;display:flex;flex-direction:column;gap:24px;align-items:flex-start"><h2 style="font-size:clamp(36px,5vw,62px);font-weight:800">Birlikte daha güçlüyüz</h2><p style="font-size:20px">Yürüyüşler, atölyeler ve gönüllülük seni bekliyor.</p><a class="h-ghost" href="etkinlikler.html" style="--c:#7A3000;padding:14px 30px;border-radius:999px;background:#FFFFFF;color:#1F2430">Etkinlikleri gör</a></div>
<svg viewBox="0 0 480 400" role="img" aria-label="Bir arada duran gönüllüler çizimi" style="flex:1 1 300px;max-width:540px;width:100%"><circle cx="240" cy="200" r="190" fill="#FFFFFF" opacity=".12"/><path class="pulse" d="M240 125C170 80 195 25 240 62C285 25 310 80 240 125Z" fill="#FFFFFF"/><g class="float"><circle cx="115" cy="200" r="34" fill="#F2B891"/><path d="M60 355q0-110 55-110t55 110z" fill="#1E6B45"/></g><g class="float"><circle cx="365" cy="200" r="34" fill="#C98A64"/><path d="M310 355q0-110 55-110t55 110z" fill="#1F2430"/></g><g class="float2"><circle cx="240" cy="185" r="42" fill="#E0A47E"/><path d="M170 360q0-125 70-125t70 125z" fill="#FFCB47"/></g></svg>
</div></sc-if>
<div style="display:flex;flex-wrap:wrap;justify-content:center;align-items:center;gap:10px;padding:20px 0">
<button class="btn" type="button" onClick="{{prev}}" aria-label="Önceki slayt" style="width:48px;height:48px;border-radius:50%;border:2px solid #FFFFFF;background:transparent;color:#FFFFFF;font-size:22px">‹</button>
<sc-for list="{{dots}}" as="dot" hint-placeholder-count="3"><button type="button" onClick="{{dot.pick}}" aria-label="{{dot.label}}" style="width:44px;height:48px;border:0;background:transparent;color:#FFFFFF;font-size:26px">{{dot.mark}}</button></sc-for>
<button class="btn" type="button" onClick="{{next}}" aria-label="Sonraki slayt" style="width:48px;height:48px;border-radius:50%;border:2px solid #FFFFFF;background:transparent;color:#FFFFFF;font-size:22px">›</button>
</div>
</header>

<section style="padding:80px 5%;display:flex;flex-direction:column;gap:32px">
<div><h2 style="font-size:38px;color:var(--food,#1E6B45)">Sağlıklı Beslenme</h2><p>Güne enerji katan seçimlerden birkaçı.</p></div>
<div class="cg" style="gap:24px">
<article class="card" style="border-radius:24px;background:#FFFFFF;overflow:hidden"><svg viewBox="0 0 300 170" aria-hidden="true" style="display:block;width:100%;background:#CDEBD6"><path d="M60 85h180q-10 60-90 60T60 85z" fill="#FFFFFF"/><g fill="#4FA66A"><circle cx="100" cy="76" r="26"/><circle cx="190" cy="72" r="30"/></g><circle cx="145" cy="68" r="28" fill="#E8553E"/><circle cx="222" cy="82" r="16" fill="#F59B2D"/></svg><div style="padding:24px"><h3>Renkli salata</h3><p>Mevsim sebzeleriyle tabağını zenginleştir.</p></div></article>
<article class="card" style="border-radius:24px;background:#FFFFFF;overflow:hidden"><svg viewBox="0 0 300 170" aria-hidden="true" style="display:block;width:100%;background:#FFE7B8"><path d="M70 80h160q-8 70-80 70T70 80z" fill="#7A4B2A"/><ellipse cx="150" cy="80" rx="80" ry="22" fill="#FFFDF6"/><g fill="#E8553E"><circle cx="125" cy="74" r="11"/><circle cx="172" cy="84" r="9"/></g><g fill="#5B4B9C"><circle cx="150" cy="70" r="9"/><circle cx="192" cy="74" r="8"/></g></svg><div style="padding:24px"><h3>Yoğurt ve yulaf</h3><p>Meyve ekleyerek doyurucu bir ara öğün.</p></div></article>
<article class="card" style="border-radius:24px;background:#FFFFFF;overflow:hidden"><svg viewBox="0 0 300 170" aria-hidden="true" style="display:block;width:100%;background:#D3ECF8"><path d="M110 30h80l-10 120h-60z" fill="#FFFFFF"/><path d="M115 70h70l-7 74h-56z" fill="#4DA8DA"/><circle cx="188" cy="40" r="22" fill="#FFD23F"/></svg><div style="padding:24px"><h3>Su molası</h3><p>Susamayı beklemeden gün içine yay.</p></div></article>
</div>
<div><a class="h-fill" href="beslenme.html" style="padding:14px 28px;border-radius:999px;border:2px solid #1F2430;color:#1F2430">Daha fazla beslenme önerisi</a></div>
</section>

<section style="padding:0 5% 80px;display:flex;flex-direction:column;gap:32px">
<div><h2 style="font-size:38px;color:var(--move,#A84300)">Fiziksel Aktivite</h2><p>Sana uyan hareketi seç.</p></div>
<div class="cg" style="gap:24px">
<article class="card" style="border-radius:24px;background:#FFFFFF;overflow:hidden"><svg viewBox="0 0 300 170" aria-hidden="true" style="display:block;width:100%;background:#BFE4F5"><circle cx="245" cy="38" r="22" fill="#FFCB47"/><path d="M0 140L80 45l55 70 45-55 120 100v10H0z" fill="#5E7F8C"/><path d="M62 66l18-21 18 23-12-5-8 8-6-9zM168 75l12-15 18 15-14-3-6 7z" fill="#FFFFFF"/><path d="M0 140q80-30 160-8t140-10v48H0z" fill="#3F8F58"/><path d="M130 170q10-25 45-34" stroke="#F2D7A0" stroke-width="12" fill="none"/><g fill="#1F6B45"><path d="M35 150l18-48 18 48zM250 145l16-44 16 44z"/></g><circle cx="155" cy="92" r="10" fill="#F2B891"/><rect x="138" y="103" width="14" height="24" rx="5" fill="#A84300"/><path d="M155 104v28l-10 22M155 132l13 22M156 110l18 14M176 108l-4 48" stroke="#1F2430" stroke-width="6" fill="none" stroke-linecap="round"/></svg><div style="padding:24px"><h3>Doğa yürüyüşü</h3><p>Arkadaşlarınla temiz havada adım at.</p></div></article>
<article class="card" style="border-radius:24px;background:#FFFFFF;overflow:hidden"><svg viewBox="0 0 300 170" aria-hidden="true" style="display:block;width:100%;background:#FFE0C7"><g fill="none" stroke="#1F2430" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"><circle cx="85" cy="115" r="35"/><circle cx="215" cy="115" r="35"/><path d="M85 115l35-52h55l22 52M120 63l25 52 30-52M145 115H85M108 50h26M175 63l-8-22h22"/></g></svg><div style="padding:24px"><h3>Bisiklet</h3><p>Kaskını tak, güvenli rotalarda sür.</p></div></article>
<article class="card" style="border-radius:24px;background:#FFFFFF;overflow:hidden"><svg viewBox="0 0 300 170" aria-hidden="true" style="display:block;width:100%;background:#E4DCF7"><circle cx="150" cy="85" r="60" fill="#F59B2D"/><g stroke="#1F2430" stroke-width="4" fill="none"><path d="M90 85h120M150 25v120M108 43q42 42 0 84M192 43q-42 42 0 84"/></g></svg><div style="padding:24px"><h3>Takım oyunları</h3><p>Basketbol ve voleybolla eğlen.</p></div></article>
</div>
<div><a class="h-ghost" href="aktivite.html" style="--c:#A84300;padding:14px 28px;border-radius:999px;background:var(--move,#A84300);color:#FFFFFF">Daha fazla aktivite</a></div>
</section>

<section id="program" style="margin:0 5% 80px;padding:40px 5%;border-radius:32px;background:var(--dark,#1F2430);color:#FFFFFF;display:flex;flex-direction:column;gap:20px">
<div><h2 style="font-size:36px">Haftalık programını oluştur</h2><p>Yaş grubunu, seviyeni, günlerini ve aktivitelerini seç.</p></div>
<sc-for list="{{groups}}" as="gr" hint-placeholder-count="5"><div role="group" aria-label="{{gr.title}}"><h3 style="font-size:16px;margin-bottom:8px;color:#FFCB47">{{gr.title}}</h3><div style="display:flex;flex-wrap:wrap;gap:10px"><sc-for list="{{gr.items}}" as="it" hint-placeholder-count="3"><button class="h-glow" type="button" onClick="{{it.pick}}" aria-pressed="{{it.on}}" style="min-height:44px;padding:0 18px;border-radius:12px;border:2px solid #FFCB47;background:{{it.bg}};color:{{it.fg}}">{{it.label}}</button></sc-for></div></div></sc-for>
<div aria-live="polite" style="padding:20px;border-radius:18px;background:#FFFFFF;color:#1F2430"><h3>{{summary}}</h3><p>{{advice}}</p></div>
<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:12px"><sc-for list="{{week}}" as="g" hint-placeholder-count="7"><div class="card" style="padding:18px;border-radius:18px;background:{{g.bg}};color:#1F2430;font-size:14px"><h3 style="font-size:18px">{{g.day}}</h3><p><strong>{{g.title}}</strong></p><p>{{g.warm}}</p><p>{{g.main}}</p><p>{{g.extra}}</p><p>{{g.cool}}</p></div></sc-for></div>
<div><button class="btn" type="button" onClick="{{save}}" style="min-height:48px;padding:0 28px;border:0;border-radius:999px;background:#FFCB47;color:#1F2430">Takip çizelgemi PDF olarak indir</button></div>
<p style="font-size:14px">Genel bir rehberdir, kişiye özel tıbbi plan değildir. Sağlık sorunun, ağrın veya sakatlığın varsa önce doktoruna danış.</p>
</section>

<section style="margin:0 5% 80px;padding:40px 20px;border-radius:36px;background:var(--food,#1E6B45);color:#FFFFFF;border:8px solid #FFCB47;display:flex;flex-direction:column;gap:20px;align-items:center;text-align:center">
<svg width="220" height="70" viewBox="0 0 220 70" aria-hidden="true"><circle class="pulse" cx="110" cy="30" r="24" fill="#FFCB47"/><g class="float" fill="#E8553E"><circle cx="40" cy="38" r="18"/></g><g class="float2" fill="#9BE08A"><path d="M170 60c-6-30 10-45 36-48 2 28-12 46-36 48z"/></g></svg>
<h2 style="font-size:40px">Mini Oyunlar</h2>
<div role="group" aria-label="Oyun seç" style="display:flex;flex-wrap:wrap;gap:10px;justify-content:center"><sc-for list="{{games}}" as="gm"><button class="h-glow" type="button" onClick="{{gm.pick}}" aria-pressed="{{gm.on}}" style="min-height:48px;padding:0 22px;border-radius:999px;border:2px solid #FFCB47;background:{{gm.bg}};color:{{gm.fg}};font-size:16px;font-weight:600">{{gm.label}}</button></sc-for></div>
<h3 style="font-size:26px">{{gameTitle}}</h3><p style="max-width:520px">{{gameDesc}}</p>
<p aria-live="polite" style="font:700 20px Poppins,sans-serif">{{stats}}</p>
<div aria-hidden="true" style="width:100%;max-width:520px;height:14px;border-radius:999px;background:#FFFFFF;overflow:hidden"><div style="height:100%;width:{{timeBar}};background:#FFCB47;transition:width 1s linear"></div></div>
<sc-if value="{{board3}}"><div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;width:100%;max-width:520px;padding:14px;box-sizing:border-box;border-radius:28px;background:#7A4B2A"><sc-for list="{{cells}}" as="c" hint-placeholder-count="9"><button class="{{c.cls}}" type="button" onClick="{{c.hit}}" style="height:110px;border-radius:50% 50% 24px 24px;border:4px solid #FFFFFF;background:{{c.bg}};color:#1F2430;font-size:14px;font-weight:600;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;padding:4px"><span aria-hidden="true" style="{{c.shapeStyle}}"></span><span aria-hidden="true" style="font-size:44px;line-height:1">{{c.emoji}}</span>{{c.label}}</button></sc-for></div></sc-if>
<sc-if value="{{board4}}"><div style="display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px;width:100%;max-width:520px;padding:14px;box-sizing:border-box;border-radius:28px;background:#14492E"><sc-for list="{{cards}}" as="k" hint-placeholder-count="12"><button class="tile" type="button" onClick="{{k.flip}}" aria-label="{{k.label}}" style="height:88px;border-radius:16px;border:3px solid #FFFFFF;background:{{k.bg}};font-size:38px;color:#1F2430;padding:0">{{k.face}}</button></sc-for></div></sc-if>
<button class="h-glow" type="button" onClick="{{play}}" style="min-height:52px;padding:0 36px;border-radius:999px;border:0;background:#FFCB47;color:#1F2430;font-size:18px">{{playLabel}}</button>
</section>
<dc-import name="Magaza" hint-size="100%,800px"></dc-import>

<section style="padding:0 5% 80px;display:flex;flex-direction:column;gap:32px">
<h2 style="font-size:38px;color:var(--main,#C8102E);text-align:center">Yaklaşan etkinlikler</h2>
<div style="display:flex;gap:12px;align-items:center">
<button class="h-glow" type="button" onClick="{{evPrev}}" aria-label="Önceki etkinlik" style="flex:none;width:52px;height:52px;border-radius:50%;border:2px solid #1F2430;background:#FFFFFF;color:#1F2430;font-size:24px">‹</button>
<div aria-live="polite" style="flex:1;min-width:0;overflow:hidden;border-radius:28px"><sc-for list="{{events}}" as="e" hint-placeholder-count="4"><article class="{{e.anim}}" style="display:{{e.show}};flex-direction:column;justify-content:center;gap:8px;height:300px;overflow:hidden;box-sizing:border-box;padding:24px 20px;border-radius:28px;background:{{e.color}};color:#FFFFFF;text-align:center"><p>{{e.type}} · [TARİH]</p><h3 style="font-size:26px;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden">{{e.name}}</h3><p>{{e.place}}</p><p style="display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden">{{e.about}}</p></article></sc-for></div>
<button class="h-glow" type="button" onClick="{{evNext}}" aria-label="Sonraki etkinlik" style="flex:none;width:52px;height:52px;border-radius:50%;border:2px solid #1F2430;background:#FFFFFF;color:#1F2430;font-size:24px">›</button>
</div>
<div style="text-align:center"><a class="h-ghost" href="etkinlikler.html" style="--c:#8F0B21;padding:14px 28px;border-radius:999px;background:var(--main,#C8102E);color:#FFFFFF">Tüm etkinlikler</a></div>
</section>

<div style="background:var(--main,#C8102E)"><svg viewBox="0 0 1200 60" preserveAspectRatio="none" aria-hidden="true" style="display:block;width:100%;height:60px"><path d="M0 0H1200V20Q900 70 600 30T0 40Z" style="fill:var(--ground,#FFF9F7)"/></svg></div>
<section style="background:var(--main,#C8102E);color:#FFFFFF;padding:48px 5%;display:flex;flex-wrap:wrap;gap:48px;align-items:center">
<div style="flex:1 1 380px;display:flex;flex-direction:column;gap:20px;align-items:flex-start"><h2 style="font-size:44px">Biz kimiz?</h2><p style="font-size:19px">Hareketi ve dengeli beslenmeyi birlikte alışkanlığa dönüştüren kulüp gönüllüleriyiz.</p>
<ol style="list-style:none;padding:0;margin:0;display:flex;flex-direction:column;gap:14px;font:600 20px Poppins,sans-serif"><li style="border-bottom:1px solid #FFFFFF;padding-bottom:10px">01 · Öğreniyoruz</li><li style="border-bottom:1px solid #FFFFFF;padding-bottom:10px">02 · Uyguluyoruz</li><li style="border-bottom:1px solid #FFFFFF;padding-bottom:10px">03 · Paylaşıyoruz</li></ol>
<a class="btn" href="hakkimizda.html" style="padding:14px 28px;border-radius:999px;background:#FFFFFF;color:#1F2430">Hikâyemizi oku</a></div>
<div class="card" style="flex:1 1 340px;padding:40px;border-radius:200px 200px 28px 28px;background:#FFFFFF;color:#1F2430;text-align:center;display:flex;flex-direction:column;gap:16px;align-items:center">
<svg class="float" width="110" height="90" viewBox="0 0 110 90" aria-hidden="true"><path d="M8 20h94v62H8z" fill="#FFCB47"/><path d="M8 20l47 38 47-38" fill="none" stroke="#1F2430" stroke-width="4"/></svg>
<h2>Bize yaz</h2><p>Gönüllü ol, etkinlik öner veya soru sor.</p><p><strong>[E-POSTA ADRESİ]</strong><br>[TOPLANTI GÜNÜ VE YERİ]</p><a class="h-glow" href="iletisim.html" style="padding:14px 28px;border-radius:999px;background:#1F2430;color:#FFFFFF">Mesaj gönder</a></div>
</section>

<sc-if value="{{modal}}" hint-placeholder-val="{{false}}"><div style="position:fixed;inset:0;z-index:50;background:rgba(20,22,30,.65);display:flex;align-items:center;justify-content:center;padding:20px"><div class="pop" role="dialog" aria-modal="true" aria-label="{{modalTitle}}" style="max-width:420px;padding:36px;border-radius:28px;background:#FFFFFF;text-align:center;display:flex;flex-direction:column;gap:16px"><h2>{{modalTitle}}</h2><p>{{modalText}}</p><sc-if value="{{isTask}}"><button class="btn" type="button" onClick="{{accept}}" style="min-height:48px;border:0;border-radius:999px;background:#1E6B45;color:#FFFFFF">Tamam, yapıyorum</button><button class="h-glow" type="button" onClick="{{owe}}" style="min-height:48px;border:2px solid #8F0B21;border-radius:999px;background:#FFFFFF;color:#8F0B21">Borcum olsun</button></sc-if><sc-if value="{{isInfo}}"><button class="btn" type="button" onClick="{{close}}" style="min-height:48px;border:0;border-radius:999px;background:var(--main,#C8102E);color:#FFFFFF">Tamam</button></sc-if></div></div></sc-if>
<sc-if value="{{tracking}}" hint-placeholder-val="{{false}}"><dc-import name="Takip" kind="walk" daily="{{true}}" on-close="{{stopTracking}}" hint-size="100%,100%"></dc-import></sc-if>
<div style="--wave:var(--main,#C8102E);margin-top:-1px"><dc-import name="Footer" hint-size="100%,520px"></dc-import></div>
</div>
`, (DCLogic) => {
class Component extends DCLogic {
state = { i: 0, ev: 0, tracking: false, total: 0, pal: (window.Filiz && Filiz.getTheme ? Filiz.getTheme() : 0), age: 1, level: 0, mins: 30, days: [0, 2, 4], acts: [0], score: 0, time: 0, best: 0, bests: [0, 0, 0], gm: 0, cards: [], first: -1, pairs: 0, lock: false, streak: 0, items: [], modal: null };
root = (el) => { this.el = el; };
componentDidMount() {
this.start();
this.setState({ total: this.read().p });
this.offer(90000);
this.sync = setInterval(() => { const p = this.read().p; if (p !== this.state.total) this.setState({ total: p }); }, 700);
}
offer(delay) {
const today = new Date().toDateString();
if (this.read().day === today) return;
this.welcome = setTimeout(() => {
if (this.read().day === today) return;
if (this.state.time > 0 || this.state.modal || this.state.tracking) { this.offer(30000); return; }
this.write({ ...this.read(), day: today });
this.setState({ modal: ['Günün mini görevi', '10 dakika koşu veya tempolu yürüyüş. Tamamlarsan 20 bonus puan senin! Tamam dedikten sonra görevi bitirmeden kapatırsan borç olarak kalır.', 'task'] });
}, delay);
}
componentWillUnmount() { clearInterval(this.timer); clearInterval(this.game); clearInterval(this.spawnT); clearTimeout(this.flipT); clearInterval(this.sync); clearTimeout(this.welcome); }
start() { clearInterval(this.timer); this.timer = setInterval(() => { if (!this.state.modal && !this.state.tracking) this.go(this.state.i + 1); }, 5000); }
go(n) { this.setState({ i: (n + 3) % 3 }); }
read() { try { const v = localStorage.getItem('filiz'); if (v) return JSON.parse(v); } catch (e) {} return window.__filiz || { p: 0, d: 0 }; }
write(v) { window.__filiz = v; try { localStorage.setItem('filiz', JSON.stringify(v)); } catch (e) {} }
download(week, summary) {
try { PDF.indir(Cizelge.pdf(week, summary), 'filizadim-takip-cizelgem.pdf'); this.setState({ modal: ['Çizelgen indi', 'PDF dosyası indirilenler klasörüne kaydedildi. Açıp yazdırabilirsin.', 'info'] }); }
catch (e) { this.setState({ modal: ['İndirilemedi', 'Çizelge oluşturulamadı.', 'info'] }); }
}
spawn() {
const open = []; this.state.items.forEach((x, n) => { if (!x) open.push(n); });
if (!open.length) return;
const n = open[Math.floor(Math.random() * open.length)], r = Math.random();
const good = [['🍎', 'Elma'], ['🥕', 'Havuç'], ['🥦', 'Brokoli'], ['💧', 'Su'], ['🍊', 'Portakal']], bad = [['🍟', 'Cips'], ['🥤', 'Gazlı içecek'], ['🍔', 'Burger']];
const pick = (a) => a[Math.floor(Math.random() * a.length)];
let it;
if (r < 0.12) it = { e: '⭐', t: 'Altın filiz', v: 5 };
else if (r < 0.42) { const x = pick(bad); it = { e: x[0], t: x[1], v: -3 }; }
else { const x = pick(good); it = { e: x[0], t: x[1], v: 2 }; }
this.uid = (this.uid || 0) + 1; it.id = this.uid;
this.put(n, it);
setTimeout(() => { const c = this.state.items[n]; if (c && c.id === it.id) { if (it.v > 0) this.setState({ streak: 0 }); this.put(n, null); } }, this.state.time > 15 ? 1500 : 1100);
}
put(n, it) { const items = this.state.items.slice(); items[n] = it; this.setState({ items }); }
hit(n) {
const st = this.state, it = st.items[n];
if (!it || it.fx || st.time <= 0) return;
if (st.gm === 0) { const items = st.items.slice(); items[n] = null; this.setState({ score: st.score + it.v, items }); return; }
let streak = st.streak, gain;
if (it.v < 0) { gain = it.v; streak = 0; } else { streak += 1; gain = it.v * (streak >= 5 ? 2 : 1); }
this.uid += 1; const id = this.uid;
const items = st.items.slice(); items[n] = { e: it.v < 0 ? '💥' : '✨', t: (gain > 0 ? '+' : '') + gain, v: 0, fx: true, id };
this.setState({ score: Math.max(0, st.score + gain), streak, items });
setTimeout(() => { const c = this.state.items[n]; if (c && c.id === id) this.put(n, null); }, 350);
}
shuffle() {
const good = ['Elma', 'Su', 'Yürüyüş', 'Brokoli', 'Uyku', 'Esneme'];
const bad = ['Gazlı içecek', 'Cips', 'Uzun süre ekran', 'Öğün atlamak'];
const pick = (a) => a[Math.floor(Math.random() * a.length)];
this.setState({ items: Array.from({ length: 9 }, () => Math.random() < 0.6 ? { t: pick(good), v: 1 } : { t: pick(bad), v: -1 }) });
}
stopGame() { clearInterval(this.game); clearInterval(this.spawnT); clearTimeout(this.flipT); }
pickGame(n) {
if (n === this.state.gm) return;
this.stopGame();
this.setState({ gm: n, score: 0, time: 0, streak: 0, items: [], cards: [], first: -1, pairs: 0, lock: false });
}
end(title, text) {
this.stopGame();
const gm = this.state.gm, s = Math.max(0, this.state.score), v = { ...this.read() }; v.p += s; this.write(v);
const bests = this.state.bests.slice(); bests[gm] = Math.max(bests[gm], s);
this.setState({ time: 0, items: [], streak: 0, total: v.p, bests, lock: false, modal: [title, text + ' ' + s + ' puan kazandın. Toplam puanın: ' + v.p + '.', 'info'] });
}
flip(n) {
const st = this.state, c = st.cards[n];
if (st.time <= 0 || st.lock || !c || c.open || c.done) return;
const cards = st.cards.map((x, i) => i === n ? { ...x, open: true } : x);
if (st.first < 0) { this.setState({ cards, first: n }); return; }
const a = cards[st.first], b = cards[n];
if (a.e === b.e) {
const done = cards.map((x, i) => i === n || i === st.first ? { ...x, done: true } : x), pairs = st.pairs + 1;
this.setState({ cards: done, first: -1, pairs, score: st.score + 5 });
if (pairs === 6) { this.setState({ score: st.score + 5 + st.time }); this.end('Hepsini buldun!', 'Kalan süre bonusuyla birlikte'); }
return;
}
this.setState({ cards, first: -1, lock: true });
this.flipT = setTimeout(() => { this.setState({ cards: this.state.cards.map((x) => x.done ? x : { ...x, open: false }), lock: false }); }, 700);
}
play() {
this.stopGame();
const gm = this.state.gm;
if (gm === 2) {
const pool = [['🍎', 'Elma'], ['🥕', 'Havuç'], ['🥦', 'Brokoli'], ['🍊', 'Portakal'], ['🍇', 'Üzüm'], ['🥑', 'Avokado']];
const deck = pool.concat(pool).map((x, i) => ({ e: x[0], t: x[1], open: false, done: false, id: i, r: Math.random() })).sort((a, b) => a.r - b.r).map((x, i) => ({ ...x, id: i }));
this.setState({ score: 0, time: 45, cards: deck, first: -1, pairs: 0, lock: false });
this.game = setInterval(() => { const t = this.state.time - 1; if (t <= 0) { this.end('Süre doldu!', 'Bulduğun çiftlerle ' + this.state.pairs + '/6 eşleşme.'); return; } this.setState({ time: t }); }, 1000);
return;
}
this.setState({ score: 0, time: 30, streak: 0, items: gm === 0 ? [] : [null, null, null, null, null, null, null, null, null] });
if (gm === 0) this.shuffle(); else this.spawnT = setInterval(() => this.spawn(), 650);
this.game = setInterval(() => {
const t = this.state.time - 1;
if (t <= 0) { this.end('Süre doldu!', 'Bu turda'); return; }
this.setState({ time: t }); if (gm === 0 && t % 2 === 0) this.shuffle();
}, 1000);
}
renderVals() {
const st = this.state; const { i } = st;
const events = [['Aktivite', 'Sağlık Yürüyüşü', '[BULUŞMA YERİ]', 'Birlikte tempolu yürüyüş.', '#8F0B21'], ['Beslenme', 'Dengeli Tabak Atölyesi', '[SALON]', 'Kendi örnek tabağını hazırla.', '#1E6B45'], ['Seminer', 'Sağlıklı Yaşam Söyleşisi', '[SALON]', 'Soru ve cevaplarla sohbet.', '#0B5C8C'], ['Aktivite', 'Voleybol Turnuvası', '[SPOR SALONU]', 'Takımını kur, sahaya çık.', '#A84300']];
const manual = (n) => { this.go(n); this.start(); };
const palettes = [['Klasik', '#C8102E', '#1E6B45', '#A84300', '#1F2430', '#FFF9F7'], ['Okyanus', '#0B5C8C', '#0F6E63', '#B3470F', '#0E2433', '#F3F9FC'], ['Orman', '#1F5C3A', '#4F6B12', '#8F5200', '#17281E', '#F6F8EF'], ['Gün Batımı', '#B83A1B', '#7A5B00', '#A8295A', '#33201C', '#FFF6EE'], ['Mor Enerji', '#5A32A3', '#0E6B5C', '#B0306A', '#211A36', '#F8F5FF'], ['Sade', '#9E1B32', '#3F5F52', '#6F4E37', '#202124', '#F7F5F2']];
const ages = ['11–17 yaş', '18–64 yaş', '65 yaş ve üzeri'];
const levels = ['Yeni başlıyorum', 'Orta', 'Düzenli yapıyorum'];
const actNames = ['Yürüyüş', 'Bisiklet', 'Yüzme', 'Dans', 'Takım oyunu'];
const dayNames = ['Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma', 'Cumartesi', 'Pazar'];
const chip = (label, on, pick) => ({ label, pick, on: on ? 'true' : 'false', bg: on ? '#FFCB47' : 'transparent', fg: on ? '#1F2430' : '#FFFFFF' });
const toggle = (list, n) => list.includes(n) ? (list.length > 1 ? list.filter((x) => x !== n) : list) : [...list, n].sort();
const one = (title, names, cur, key) => ({ title, items: names.map((l, n) => chip(l, n === cur, () => this.setState({ [key]: n }))) });
const chosen = dayNames.map((d, n) => n).filter((n) => st.days.includes(n));
const warm = 5, cool = 5, main = st.mins - warm - cool;
const pace = ['hafif-orta tempo', 'orta tempo', 'orta tempo, kısa hızlı bölümler'][st.level];
const strength = st.age === 0 ? chosen.slice(0, 3) : chosen.slice(0, 2);
const week = dayNames.map((day, n) => {
const k = chosen.indexOf(n);
if (k < 0) return { day, title: 'Dinlenme', warm: 'İstersen hafif bir yürüyüş', main: 'veya esneme yapabilirsin.', extra: '', cool: '', bg: '#E9E9EE' };
const act = actNames[st.acts[k % st.acts.length]];
return { day, title: act + ' · ' + st.mins + ' dk', warm: 'Isınma: ' + warm + ' dk', main: 'Ana bölüm: ' + main + ' dk, ' + pace, extra: strength.includes(n) ? 'Ek: 10 dk güçlendirme' + (st.age === 2 ? ' ve denge' : '') : '', cool: 'Soğuma ve esneme: ' + cool + ' dk', bg: '#FFF1CC' };
});
const total = chosen.length * main;
const advice = st.age === 0 ? 'Dünya Sağlık Örgütü 5–17 yaş için günde ortalama 60 dakika hareket önerir. Diğer zamanlarda da aktif kalmaya çalış.' : total >= 150 ? 'Ana bölüm süren, yetişkinler için önerilen haftalık 150 dakikaya ulaşıyor (orta şiddette).' : 'Yetişkinler için öneri haftada en az 150 dakika orta şiddette aktivite. Hazır oldukça ' + (150 - total) + ' dakika daha ekleyebilirsin.';
return {
root: this.root,
pals: palettes.map(([name, m, f, mv, d, g], n) => ({ name, main: m, on: n === st.pal ? 'true' : 'false', ring: n === st.pal ? '#FFFFFF' : 'transparent', mark: n === st.pal ? '✓' : '', pick: () => { Filiz.setTheme(n); this.setState({ pal: n }); } })),
bg: ['var(--main,#C8102E)', 'var(--food,#1E6B45)', 'var(--move,#A84300)'][i],
s0: i === 0, s1: i === 1, s2: i === 2,
prev: () => manual(i - 1), next: () => manual(i + 1),
palName: palettes[st.pal][0], total: st.total,
events: events.map(([type, name, place, about, color], n) => ({ type, name, place, about, color, show: n === st.ev ? 'flex' : 'none', anim: st.dir < 0 ? 'from-left' : 'from-right' })),
evPrev: () => this.setState({ ev: (st.ev + 3) % 4, dir: -1 }), evNext: () => this.setState({ ev: (st.ev + 1) % 4, dir: 1 }),
isTask: !!st.modal && st.modal[2] === 'task', isInfo: !!st.modal && st.modal[2] !== 'task',
accept: () => { const v = { ...this.read() }; v.d = (v.d || 0) + 1; this.write(v); this.setState({ modal: null, tracking: true }); },
owe: () => { const v = { ...this.read() }; v.d += 1; this.write(v); this.setState({ modal: null }); },
tracking: st.tracking, stopTracking: () => this.setState({ tracking: false }),
dots: [0, 1, 2].map((n) => ({ mark: n === i ? '●' : '○', label: 'Slayt ' + (n + 1), pick: () => manual(n) })),
groups: [
one('1. Yaş grubu', ages, st.age, 'age'), one('2. Seviye', levels, st.level, 'level'),
{ title: '3. Günler', items: dayNames.map((d, n) => chip(d, st.days.includes(n), () => this.setState({ days: toggle(st.days, n) }))) },
{ title: '4. Aktiviteler (birden fazla seçebilirsin)', items: actNames.map((a, n) => chip(a, st.acts.includes(n), () => this.setState({ acts: toggle(st.acts, n) }))) },
{ title: '5. Günlük süre', items: [20, 30, 45, 60].map((m) => chip(m + ' dk', st.mins === m, () => this.setState({ mins: m }))) }
],
week, advice, summary: chosen.length + ' gün · ana bölüm toplamı haftada ' + total + ' dakika',
save: () => this.download(week, chosen.length + ' gün · ' + ages[st.age] + ' · ' + levels[st.level]),
score: st.score, time: st.time, best: st.bests[st.gm], playLabel: st.time > 0 ? 'Baştan başla' : 'Oyunu başlat', play: () => this.play(),
timeBar: Math.round(st.time / (st.gm === 2 ? 45 : 30) * 100) + '%',
streak: st.streak,
games: ['Filiz Yakala', 'Hasat Zamanı', 'Eşleştir'].map((label, n) => ({ label, on: n === st.gm ? 'true' : 'false', bg: n === st.gm ? '#FFCB47' : 'transparent', fg: n === st.gm ? '#1F2430' : '#FFFFFF', pick: () => this.pickGame(n) })),
gameTitle: ['Filiz Yakala', 'Hasat Zamanı', 'Eşleştir: Sağlıklı Sepet'][st.gm],
gameDesc: ['30 saniyede sağlıklı alışkanlıklara dokun (+1). Diğerlerinden kaçın (−1).', 'Toprağın altından çıkan sağlıklı besinleri topla (+2). Atıştırmalıklardan kaç (−3). Altın filiz ⭐ +5! Art arda 5 doğru yakalarsan puanlar ikiye katlanır.', '45 saniyede 6 çift sağlıklı besini bul. Her çift +5 puan; hepsini erken bulursan kalan süre kadar bonus kazanırsın.'][st.gm],
stats: ['Puan: ' + st.score, st.gm === 1 ? 'Seri: ' + st.streak : st.gm === 2 ? 'Eşleşme: ' + st.pairs + '/6' : '', 'Süre: ' + st.time, 'En iyi: ' + st.bests[st.gm], 'Toplam: ' + st.total].filter(Boolean).join(' · '),
board3: st.gm !== 2, board4: st.gm === 2,
cards: st.cards.map((c, n) => ({ face: c.open || c.done ? c.e : '🌱', bg: c.done ? '#CDEBD6' : c.open ? '#FFF7D6' : '#9BE08A', label: c.open || c.done ? c.t : 'Kapalı kart', flip: () => this.flip(n) })),
cells: Array.from({ length: 9 }, (_, n) => {
const it = st.items[n];
if (st.gm === 0) { const look = { 'Elma': ['#FFD9D2', '#E8553E', '50%'], 'Su': ['#D3ECF8', '#2A7FB0', '0 50% 50% 50%'], 'Yürüyüş': ['#FFE0C7', '#A84300', '30%'], 'Brokoli': ['#CDEBD6', '#2E8B57', '50% 50% 20% 20%'], 'Uyku': ['#E4DCF7', '#5A32A3', '50% 0 50% 50%'], 'Esneme': ['#FFF1CC', '#E6A93A', '80% 0'], 'Gazlı içecek': ['#E3E3E8', '#6B6F7B', '8px'], 'Cips': ['#F1E3C6', '#9C6B2E', '50% 10%'], 'Uzun süre ekran': ['#DDE3EA', '#394253', '4px'], 'Öğün atlamak': ['#EEE4E4', '#7E5A5A', '50%'] }[it ? it.t : ''] || ['#C99B6D', '#2E8B57', '80% 0 80% 0'];
return { label: it ? it.t : 'Bekle', emoji: '', bg: look[0], shapeStyle: 'width:36px;height:36px;border-radius:' + look[2] + ';background:' + look[1] + ';border:3px solid #FFFFFF', cls: it ? 'tile on' : 'tile', hit: () => this.hit(n) }; }
const bg = !it ? '#C99B6D' : it.fx ? '#FFF7D6' : it.v < 0 ? '#F9DCDC' : it.v > 2 ? '#FFF1B8' : '#F8F2E6';
return { label: it ? it.t : '', emoji: it ? it.e : '', bg, shapeStyle: 'display:none', cls: it ? 'tile on' : 'tile', hit: () => this.hit(n) };
}),
modal: !!st.modal, modalTitle: st.modal ? st.modal[0] : '', modalText: st.modal ? st.modal[1] : '', close: () => this.setState({ modal: null })
};
}
}
return Component;
});
