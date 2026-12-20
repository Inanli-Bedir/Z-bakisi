// Meyve ağacı: one hotspot per member. Stories are the members' own texts from the original zbakis.com.tr tree.
const members = [{"name":"Semra","fruit":"İncir","kind":"drawn","x":45,"y":9,"color":"#6e4560","story":"Ben inciri seçtim çünkü incirin çok özel bir sırrı vardır. Çiçeklerini dışarıya göstermez; onlar meyvesinin içinde açar, kendi içinde büyür ve olgunlaşır. Sanat da biraz böyledir. Bir eser ortaya çıkmadan önce insanın içinde filizlenir. Bazen bir düşüncede, bazen bir duyguda, bazen de kelimelere, renklere ya da biçimlere dönüşmeyi bekleyen küçücük bir hayalde hayat bulur. Sanatçı, iç dünyasında büyüttüğü bu çiçekleri sabırla besler ve zamanı geldiğinde onları bir esere dönüştürerek dünyayla paylaşır.\n\nİncir de tıpkı sanat gibi, mütevazı görünümünün ardında nice ayrıntıyı, hikâyeyi ve anlamı saklar. Her bir tanesi, kendi içinde ayrı bir güzellik taşır; bir araya geldiklerinde ise bir bütünün parçası olurlar."},{"name":"Sude","fruit":"Karadut","kind":"photo","x":57.4,"y":17.8,"color":"#2c3352","story":"Karadutun koyu renginin ardında sakladığı kırmızıyı, dokunulduğunda bıraktığı izi ve ilk tadımda ekşimsi olup damağa yerleşince vazgeçilmesi zorlaşan hâlini severim. Karadut olurdum çünkü bir şeyin asıl hikâyesinin, dışarıdan nasıl göründüğünde değil, dokunduğu yerde bıraktığı izde saklı olduğuna inanırım. Ben de geçtiğim hayatlarda karadut gibi, göründüğümden daha açık renkli izler bırakmak isterdim. Birinin hatırasında, bir başkasının gülümsemesinde, belki de hiç beklemediğim bir kalbin en güzel köşesinde… Herkesin sevmek zorunda olmadığı ama sevenin tadını unutmadığı bir şey gibi. Kimi meyveler göze hitap eder, karadut ise biraz da ruha dokunur. Koyu renginin ardındaki canlı kırmızıyı ancak ona dokunanlar görür. Karanın da içinde kendine has bir renk taşıyabileceğini hatırlatır insana. Çünkü bazı güzellikler, ancak yakından bakmaya cesaret edenlere görünür."},{"name":"Betül","fruit":"Limon","kind":"drawn","x":76,"y":10,"color":"#d6b850","story":"Limonu seçtim çünkü onun başta verdiği ekşi tadı ve acı kabuğu, herkesçe sevilmesine engel olan bir durum ama doğru şekillerde ve doğru yerde tüketildiğinde bambaşka bir lezzet bulursunuz. Benim kişiliğim de böyledir; başta limonun acı kabuğu gibi mesafeli bir duruşum olabilir ama içeride durum bambaşkadır.\n\nKalemim için konuşacak olursam, kendi kalemimin de hitap ettiği belli bir kitle elbette var, ama burada birlikteyken kendi tarzımı da dahil ederek, her fikrin harmanlanmasıyla ortaya çıkan eserler, cümleler ve üretimler tek bir tadı çeşitlendirerek bambaşka şekillerde hissedilmesine olanak sağlar. Bu da bana her çeşitte görebileceğiniz limonu çağrıştırıyor."},{"name":"Aleyna","fruit":"Nar","kind":"photo","x":27.8,"y":26.2,"color":"#a93c2c","story":"Narı seçtim çünkü dışarıdan tek ve bütün görünse de içinde sayısız taneyi saklar. Her tanesi ayrı bir duyguya, anıya ve hikâyeye benzer. Üstelik nar bereketli bir meyvedir. Bir taneden birçok tane doğar. Kelimeler de böyledir. Bazen tek bir cümle, bir insanda onlarca düşünceye ve duyguya dönüşür.\n\nYazın güneşini içinde saklar; biz onu kışın açtığımızda geçmiş bir mevsimin renkleriyle karşılaşırız. Edebiyat da içimizde yaşananları zamanın ötesine taşıyıp başkalarının dünyasında yeniden yeşertir."},{"name":"Zeynep","fruit":"Armut","kind":"photo","x":68.2,"y":28.9,"color":"#9aa77e","story":"Armudu seçtim çünkü en sevdiğim meyve. Çok sevdiğim “Armut piş, ağzıma düş.” diye bir deyim var. Bu deyim, hiçbir çaba harcamadan bir şeylerin kendiliğinden gerçekleşmesini bekleyen insanlar için kullanılıyor. Hem anlamını sevdiğim hem de içinde en sevdiğim meyve geçtiği için armut benim için güzel bir seçim oldu."},{"name":"Azra","fruit":"Şeftali","kind":"drawn","x":90,"y":27,"color":"#eda27a","story":"Ben şeftaliyi seçtim çünkü benim için sadece tadı güzel bir meyve değil; somut bir anıya ve zamana uzanan özel bir bağdır. Çocukluğumun yazlarında, yaylada anneannemlerin bahçesinde kendime ait ufak bir şeftali ağacım vardı. Her yaz oraya gittiğimde dallarından kendi şeftalilerimi toplar, o anın tadını çıkarırdım.\n\nO günlerden bu yana şeftali, bana kendimi bir yere ait hissettiren, huzur ve köklerimi hatırlatan bir sembole dönüştü. Benim için şeftali, geçmişin sıcak hatıralarını bugüne taşıyan yaşayan bir izdir."},{"name":"Sultan","fruit":"Elma","kind":"drawn","x":17,"y":14,"color":"#a8382d","story":"Ben elmayı seçtim çünkü benim yazılarımda açık ara farkla ele aldığım konu aşk ve aşk deyince aklıma Adem ile Havva'nın yasak elma efsanesi geliyor.\n\nCennet bahçesinde yaşayan Adem ve Havva'ya yaratıcı tarafından yalnızca tek bir ağaçtaki meyveye dokunmamaları emredilir; ancak şeytanın kışkırtmasıyla Havva yasak meyveden yer ve ardından Adem de bu meyveyi tadar. Bu itaatsizliğin ardından cennetten kovulan Adem ve Havva, yeryüzünde kendi emekleriyle yaşam mücadelesi vermeye ve hatalarının sonuçlarıyla yüzleşmeye mahkûm edilirken; halk anlatılarında yasak olarak kullanılan bu sembolik meyve insanlığın masumiyetini kaybetmesini, özgür iradesini ve günahla tanışmasını temsil eder."},{"name":"Özlem","fruit":"Kiraz","kind":"drawn","x":8,"y":31,"color":"#b02c35","story":"Kirazı seçtim çünkü kırmızı en sevdiğim renk. Bunun yanında kirazın küçük ama kendine özgü tadı, bana kelimelerin azıyla çok şey anlatabilmesini hatırlatıyor. Tıpkı kitaplarda olduğu gibi, bazen küçücük bir ayrıntı bile koca bir hikâyenin anlamını değiştirebilir."},{"name":"Nisa","fruit":"Domates","kind":"photo","x":83.1,"y":50.9,"color":"#c9553a","story":"Domatesi meyvem olarak seçtim çünkü hakkında beni en çok şaşırtan şey, çok geç fark edilmesi. Potansiyelini geç fark eden bir ben gibi adeta.\n\nDomatesin geç fark edilmesi kadar farklı kalıplara sokulması da bende şok etkisi yarattı. Başlangıçta, olgunlaşmamış yeşil rengi yüzünden zehirli sanılıp egzotik bir süs bitkisi olarak kullanılmış. Bazı nedenlerden dolayı zenginler zehirlenirken fakirler zehirlenmediği için hem “fakir yiyeceği” hem de “zehirli elma” olarak adlandırılmış.\n\nDomates, dünyanın en güzel nimetlerinden biriyken böyle adlandırılması ve keşfedildikten yıllar sonra zehirli olmadığının anlaşılması bana çok dokundu."},{"name":"Asu","fruit":"Böğürtlen","kind":"photo","x":28.5,"y":46.2,"color":"#3b3052","story":"Böğürtleni seçtim çünkü kendiliğinden yetişebilen özgür bir meyvedir. Tutunduğu neredeyse her toprakta hayatta kalabilir. Meyvelerini yiyebilmek için dikenlerinin elimize batmasını da göze almamız, ona sabırla yaklaşmamız gerekir. Benim için böğürtlen doğal bir sınırı, korunmayı ve özgürlüğü temsil eder."},{"name":"Taha","fruit":"Kivi","kind":"photo","x":69.6,"y":53.1,"color":"#93a079","story":"Kiviyi seçtim çünkü elma, muz veya çilek gibi çok popüler ve klasik meyvelerin yanında kivi daha egzotik ve kendine has, bence."},{"name":"Nisanur","fruit":"Vişne","kind":"drawn","x":40,"y":38.5,"color":"#7a1a28","story":"Vişneyi seçtim çünkü küçüklüğümde onları kulağıma küpe olarak takan annemdi. Beni severken anneannemin bahçesinden vişne koparır, kulağıma takar, verdiği öğütleri tamamlarken \"Bu da kulağına küpe olsun.\" derdi. Aynaya baktığımda hep şunu düşünürdüm, \"Ben bir vişneyim\". Bu cümle başta yaptıklarından ders çıkaran birisi olduğumdan dolayı kurulmuş gibi görünebilir, fakat aslında benim için anlamı;\n\"Ben insanların alması gereken dersim\" şeklindeydi.\n\nKişisel hikâyelerimdi bana bu cümleyi kurduran. Bazen de yanlış muamele gören insanları düşünüp onlardan ders almalı, insanlara nasıl davrandığımızı buna göre ölçmeliyiz."},{"name":"Mehtap","fruit":"Üzüm","kind":"drawn","x":49,"y":30,"color":"#5b3a6b","story":"Üzüm çok geçmiş yıllardan beri bizimle aslında. Mitoloji, sanat ve eski zamanlarda sarayların vazgeçilmez bir sembolü diyebiliriz. Benim için ise üzümün birçok tanesi var ve hepsi birbirine bağlı bir şekilde duruyor; ben ise burada sizleri ve bizleri görüyorum. Varlık ve birlik içinde hep beraber. Biz de her zaman birbirimize yazılarımızla o üzüm bağları gibi birlik içinde kalalım."},{"name":"Vildan","fruit":"Kavun","kind":"drawn","x":11,"y":51,"color":"#d9bd6a","story":"Kavunu seçtim çünkü çok yakın bir arkadaşımın en sevdiği meyve ve Türk edebiyatında ve Akdeniz kültüründe masumiyetin, yaz akşamlarının, geçip giden zamanın ve biraz da melankolinin simgesidir. Dışarıdan pürüzsüz ve sarı bir sükûnet sunar; ama kesildiği an etrafa yayılan o yoğun, tatlı ve biraz da bayıltıcı koku, herkesi aniden geçmişteki bir yaz gününe, kayıp bir anıya ışınlar."},{"name":"Eren","fruit":"Mandalina","kind":"drawn","x":78,"y":40,"color":"#e07a2c","story":"Mandalinayı seçtim çünkü şaşırtıcı olmayacağı üzere, kalbimde ayrı bir yeri olan en sevdiğim meyve olması. Benim için bundan da fazlasını taşıyor; birlikteliğin, sığınak gibi sağlam ve güvenli bir alanın da sessiz bir simgesi. Her biri kendi halinde duran dilimler, kabuğun o sıcak sarmalında buluşup tek bir bütünde kaynaşır, birbirine yaslanarak ayakta kalır. Biz de bu projede tıpkı bir mandalina gibi; farklı ama birbirine kenetlenmiş, tek bir bütünüz."}];
// Fruit illustrations (viewBox 0 0 40 40, body centred near 20,23). Matte paper look: flat colour,
// a shared soft shade/highlight overlay, cream paper stems and sage paper leaves like the tree's own.
const STEM = '#efe5cf', LEAF = '#8f9c73';
const stem = d => `<path d="${d}" fill="none" stroke="${STEM}" stroke-width="1.8" stroke-linecap="round"/>`;
const leaf = d => `<path d="${d}" fill="${LEAF}"/><path d="${d}" fill="url(#zb-shade)"/>`;
const shaded = (shape, color) => shape(color) + shape('url(#zb-shade)');
const circle = (cx, cy, r) => c => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${c}"/>`;
const path = d => c => `<path d="${d}" fill="${c}"/>`;
const FRUIT_ART = {
  'İncir': c => stem('M20 9V4') + shaded(path('M20 8c-3 0-3 4-4.5 7-4.5 6-5.5 12-2.5 17 3 4.5 11 4.5 14 0 3-5 2-11-2.5-17C23 12 23 8 20 8z'), c) + '<path d="M17 19q-1 8 1 14M23 19q1 8-1 14" stroke="#fff" stroke-opacity=".22" fill="none"/>',
  'Limon': c => stem('M21 13l1-5') + leaf('M22 9c3-5 9-6 12-4-3 4-8 6-12 4z') + shaded(path('M5 25c0-8 8-12 16-12s14 4 14 10c0 7-7 11-15 11S5 32 5 25z'), c) + `<circle cx="4.6" cy="26" r="1.7" fill="${c}"/><circle cx="35.4" cy="22" r="1.7" fill="${c}"/>`,
  'Şeftali': c => stem('M20 12V7') + leaf('M20 8c2-5 8-6 11-4-2 4-7 6-11 4z') + shaded(circle(20, 24, 12), c) + '<circle cx="24.5" cy="27" r="7.5" fill="#d9664b" fill-opacity=".45"/><path d="M20 12.5q-5 11 0 23" stroke="#7a3d22" stroke-opacity=".3" fill="none"/>',
  'Elma': c => stem('M20 14q-1-5 1.5-9') + leaf('M21 8c3-4 8-4 10-2-3 3-7 4-10 2z') + shaded(path('M20 14c-4-4-12-3-12 7 0 9 6 14 12 12 6 2 12-3 12-12 0-10-8-11-12-7z'), c),
  'Kiraz': c => stem('M13 27q2-14 9-22M27 27q-3-13-5-22') + leaf('M22 6c3-3 8-3 10 0-3 2-7 3-10 0z') + shaded(circle(12.5, 29.5, 6.5), c) + shaded(circle(27.5, 29.5, 6.5), c),
  'Vişne': c => stem('M12 28q3-14 8-23M28 28q-3-14-8-23M20 23V5') + shaded(circle(11.5, 30.5, 5.3), c) + shaded(circle(28.5, 30.5, 5.3), c) + shaded(circle(20, 25.5, 5.3), c),
  'Üzüm': c => stem('M20 11V5') + leaf('M21 8c2-4 8-5 11-2-2 3-7 5-11 2z') + [[12, 15], [20, 15], [28, 15], [8.5, 22], [16, 22], [24, 22], [31.5, 22], [12, 29], [20, 29], [28, 29], [16, 35.5], [24, 35.5]].map(([x, y]) => shaded(circle(x, y, 4.4), c)).join(''),
  'Kavun': c => stem('M20 12.5V8') + shaded(path('M6 24c0-7 6-12 14-12s14 5 14 12-6 12-14 12S6 31 6 24z'), c) + '<path d="M11 15q-3 9 0 18M20 12.5v23M29 15q3 9 0 18M15 13q-2 11 0 22M25 13q2 11 0 22" stroke="#8a7a3a" stroke-opacity=".35" fill="none"/>',
  'Mandalina': c => stem('M20 13V8') + leaf('M20 10c1-5 7-7 11-5-2 4-7 7-11 5z') + shaded(path('M7 25c0-7 6-12 13-12s13 5 13 12-6 11-13 11S7 32 7 25z'), c) + '<g fill="#7a3a10" fill-opacity=".2"><circle cx="14" cy="21" r=".9"/><circle cx="25" cy="20" r=".9"/><circle cx="19" cy="28" r=".9"/><circle cx="27" cy="28" r=".9"/><circle cx="12" cy="29" r=".9"/></g>',
  'Nar': c => stem('M20 11V6') + shaded(path('M15.5 13.5l1-5 2.2 3 1.3-4 1.3 4 2.2-3 1 5z'), c) + shaded(circle(20, 24.5, 12), c),
  'Domates': c => shaded(path('M8 24c0-7 5-11 12-11s12 4 12 11-5 12-12 12S8 31 8 24z'), c) + '<path d="M20 8v6M20 14l-7-2 5 3-4 4 6-3 1 5 1-5 6 3-4-4 5-3z" fill="#6f8a4c" stroke="#6f8a4c" stroke-width="1.2" stroke-linejoin="round"/>',
  'Karadut': c => stem('M20 9V4') + [[17, 12], [23, 12], [14.5, 18], [20, 18], [25.5, 18], [14.5, 24], [20, 24], [25.5, 24], [16, 30], [22, 30], [19, 35]].map(([x, y]) => shaded(circle(x, y, 3.8), c)).join(''),
  'Böğürtlen': c => '<path d="M20 7v5M20 12l-6-2 4 3M20 12l6-2-4 3" stroke="#6f8a4c" stroke-width="1.6" fill="none" stroke-linecap="round"/>' + [[20, 24], [13, 24], [27, 24], [16.5, 17.5], [23.5, 17.5], [16.5, 30.5], [23.5, 30.5]].map(([x, y]) => shaded(circle(x, y, 4.3), c)).join(''),
  'Armut': c => stem('M20 7q1-3 3-4') + shaded(path('M20 6c-3 0-3.5 4-4 7-1 3-6 6-6 13 0 6 4.5 9 10 9s10-3 10-9c0-7-5-10-6-13-.5-3-1-7-4-7z'), c),
  'Kivi': c => '<ellipse cx="20" cy="22" rx="14" ry="12" fill="#8a6a45"/><ellipse cx="20" cy="22" rx="11.3" ry="9.5" fill="' + c + '"/><ellipse cx="20" cy="22" rx="11.3" ry="9.5" fill="url(#zb-shade)"/><ellipse cx="20" cy="22" rx="3.6" ry="2.8" fill="#f1ecd2"/><g fill="#2b2418">' + Array.from({ length: 12 }, (_, i) => { const a = i / 12 * Math.PI * 2; return `<ellipse cx="${(20 + Math.cos(a) * 6.2).toFixed(1)}" cy="${(22 + Math.sin(a) * 5).toFixed(1)}" rx=".7" ry="1.1" transform="rotate(${(a * 180 / Math.PI + 90).toFixed(0)} ${(20 + Math.cos(a) * 6.2).toFixed(1)} ${(22 + Math.sin(a) * 5).toFixed(1)})"/>`; }).join('') + '</g>'
};
const fruitSVG = member => `<svg viewBox="0 0 40 40" aria-hidden="true" focusable="false">${FRUIT_ART[member.fruit](member.color)}</svg>`;
// One shared paint server for the soft paper shading (highlight top-left, shade bottom-right).
document.body.insertAdjacentHTML('beforeend', '<svg width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false"><defs><radialGradient id="zb-shade" cx="34%" cy="28%" r="78%"><stop offset="0" stop-color="#fff" stop-opacity=".32"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#2a1a0c" stop-opacity=".34"/></radialGradient></defs></svg>');

const hexRGB = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255);
const luminance = h => { const [r, g, b] = hexRGB(h).map(v => v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
const mix = (a, b, t) => '#' + hexRGB(a).map((v, i) => Math.round((v * (1 - t) + hexRGB(b)[i] * t) * 255).toString(16).padStart(2, '0')).join('');
// Colour roles per member: the fruit colour itself, a label text colour that stays readable on it,
// and a darker accent for small text on the ivory dialog when the fruit is a light colour.
const fruitTheme = color => ({ '--fruit': color, '--fruit-ink': luminance(color) > 0.3 ? '#162d36' : '#fff', '--fruit-text': luminance(color) > 0.12 ? mix(color, '#162d36', 0.45) : color });

const fruitContainer = document.getElementById('fruits');
const storyDialog = document.getElementById('story-dialog');
let lastSpot = null;
function openStory(member, spot) {
  lastSpot = spot;
  Object.entries(fruitTheme(member.color)).forEach(([k, v]) => storyDialog.style.setProperty(k, v));
  document.getElementById('story-swatch').innerHTML = fruitSVG(member);
  document.getElementById('story-fruit').textContent = member.fruit.toLocaleUpperCase('tr');
  document.getElementById('story-name').textContent = member.name;
  document.getElementById('story-text').replaceChildren(...member.story.split(/\n\s*\n/).map(text => { const p = document.createElement('p'); p.textContent = text.trim(); return p; }));
  document.getElementById('story-text').scrollTop = 0;
  storyDialog.showModal();
  storyDialog.querySelector('.story-close').focus();
}
storyDialog.querySelector('.story-close').addEventListener('click', () => storyDialog.close());
storyDialog.addEventListener('click', event => { if (event.target === storyDialog) storyDialog.close(); });
storyDialog.addEventListener('close', () => { if (lastSpot) lastSpot.focus(); });
members.forEach(member => {
  const button = document.createElement('button');
  button.type = 'button';
  // "photo": the fruit is already in the photograph; "drawn": an illustrated fruit is added on that branch.
  button.className = 'tree-spot tree-spot--' + member.kind;
  button.style.left = member.x + '%'; button.style.top = member.y + '%';
  Object.entries(fruitTheme(member.color)).forEach(([k, v]) => button.style.setProperty(k, v));
  if (member.x < 18) button.dataset.align = 'start';
  if (member.x > 82) button.dataset.align = 'end';
  button.dataset.label = member.name + ' · ' + member.fruit;
  button.setAttribute('aria-label', member.name + ' — ' + member.fruit + '. Hikâyesini oku');
  button.setAttribute('aria-haspopup', 'dialog');
  const mark = document.createElement('span'); mark.className = 'tree-spot-mark'; mark.setAttribute('aria-hidden', 'true');
  if (member.kind === 'drawn') mark.innerHTML = fruitSVG(member);
  button.append(mark);
  button.addEventListener('click', () => openStory(member, button));
  fruitContainer.append(button);
});

// Entrance animations for the "Bizi tanı" section. The hidden start states only
// exist under .reveal-ready, so everything stays visible if this never runs.
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const revealTargets = [document.querySelector('.about-teaser'), document.querySelector('.still-life')].filter(Boolean);
if (revealTargets.length && 'IntersectionObserver' in window && !reducedMotion) {
  document.documentElement.classList.add('reveal-ready');
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      revealObserver.unobserve(entry.target);
      // Wait for the layer images so each object fades in rather than popping in late.
      const images = Array.from(entry.target.querySelectorAll('.still-layer img'));
      Promise.all(images.map(img => img.decode().catch(() => {}))).then(() => entry.target.classList.add('is-revealed'));
    });
  }, { threshold: 0.2 });
  revealTargets.forEach(target => revealObserver.observe(target));
}

// Vizyon ve Değerler: value rows slide in from the left. Wide screens: one staggered sequence when the
// list enters the viewport. Narrow screens: each row on its own, as it becomes visible.
const valueRows = Array.from(document.querySelectorAll('.vz-row'));
if (valueRows.length && 'IntersectionObserver' in window && !reducedMotion) {
  document.documentElement.classList.add('values-anim');
  const narrow = window.matchMedia('(max-width: 900px)').matches;
  const rowObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      rowObserver.unobserve(entry.target);
      (narrow ? [entry.target] : valueRows).forEach(row => row.classList.add('is-in'));
    });
  }, { threshold: narrow ? 0.35 : 0.15 });
  if (narrow) valueRows.forEach(row => rowObserver.observe(row));
  else rowObserver.observe(document.querySelector('.vz-list'));
}
