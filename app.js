const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.navigation');
function closeMenu() {
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.setAttribute('aria-label', 'Menüyü aç');
  navigation.classList.remove('is-open');
}
menuButton.addEventListener('click', () => {
  const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!isOpen));
  menuButton.setAttribute('aria-label', isOpen ? 'Menüyü aç' : 'Menüyü kapat');
  navigation.classList.toggle('is-open', !isOpen);
});
navigation.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
document.addEventListener('keydown', event => { if (event.key === 'Escape') closeMenu(); });
document.addEventListener('click', event => { if (!event.target.closest('.header')) closeMenu(); });
window.matchMedia('(min-width: 641px)').addEventListener('change', closeMenu);

const fields = {
  literature: { word: 'kelime.', symbol: '“', label: 'BİR KELİMEYLE BAŞLAR HER ŞEY.', kicker: 'KELİMELERİN AÇTIĞI YER', title: 'Anlatacak bir<br> hikâyen var.', description: 'Şiir, öykü, deneme ya da henüz adını koymadığın bir metin. Kelimelerle kendi dünyanı kurarken, seninle aynı heyecanı paylaşan kalemlerle tanış.', tags: ['Şiir', 'Öykü', 'Deneme', 'Yazarlık'] },
  visual: { word: 'renk.', symbol: '✳', label: 'HER RENK, BAŞKA BİR İHTİMAL.', kicker: 'BAKIŞINI GÖRÜNÜR KIL', title: 'Dünyanı kendi<br> renklerinle anlat.', description: 'Bir fırça darbesi, bir fotoğraf karesi, biçim alan bir parça kil. Görsel sanatların farklı dillerinde kendini ifade et, yeni bakışlarla ilhamını büyüt.', tags: ['Resim', 'Fotoğraf', 'Seramik', 'Tasarım'] },
  music: { word: 'ses.', symbol: '♪', label: 'HER SESİN BURADA BİR YERİ VAR.', kicker: 'ORTAK BİR RİTİMDE', title: 'İçindeki melodiyi<br> bizimle paylaş.', description: 'Bir enstrüman, bir ses, aklına takılan bir melodi. Müziğin bir araya getiren gücüyle tanış, farklı tınıları aynı hayalin etrafında buluştur.', tags: ['Enstrüman', 'Vokal', 'Beste', 'Birlikte müzik'] },
  stage: { word: 'ifade.', symbol: '✺', label: 'HİKÂYEN SAHNEDE HAYAT BULSUN.', kicker: 'ANIN İÇİNDE, BİRLİKTE', title: 'Hareket et.<br> Hikâyene hayat ver.', description: 'Bazen bir hareket, bazen bir replik anlatır her şeyi. Dans ve tiyatroyla kendi ifade biçimini keşfet; sahnenin heyecanını aynı tutkuyu taşıyanlarla paylaş.', tags: ['Tiyatro', 'Dans', 'Performans', 'Sahne'] }
};
const tabs = Array.from(document.querySelectorAll('[role="tab"]'));
const panel = document.getElementById('field-panel');
function activateField(tab) {
  const key = tab.dataset.field;
  const field = fields[key];
  tabs.forEach(item => { item.setAttribute('aria-selected', String(item === tab)); item.tabIndex = item === tab ? 0 : -1; });
  panel.setAttribute('aria-labelledby', tab.id);
  document.getElementById('field-visual').className = 'field-visual ' + key;
  document.getElementById('visual-word').textContent = field.word;
  document.getElementById('visual-symbol').textContent = field.symbol;
  document.getElementById('visual-label').textContent = field.label;
  document.getElementById('field-kicker').textContent = field.kicker;
  document.getElementById('field-title').innerHTML = field.title;
  document.getElementById('field-description').textContent = field.description;
  document.getElementById('field-tags').replaceChildren(...field.tags.map(label => { const span = document.createElement('span'); span.textContent = label; return span; }));
  panel.classList.remove('changing');
  requestAnimationFrame(() => panel.classList.add('changing'));
}
tabs.forEach((tab, index) => {
  tab.addEventListener('click', () => activateField(tab));
  tab.addEventListener('keydown', event => {
    let next;
    if (event.key === 'ArrowRight') next = (index + 1) % tabs.length;
    if (event.key === 'ArrowLeft') next = (index - 1 + tabs.length) % tabs.length;
    if (event.key === 'Home') next = 0;
    if (event.key === 'End') next = tabs.length - 1;
    if (next !== undefined) { event.preventDefault(); activateField(tabs[next]); tabs[next].focus(); }
  });
});

const members = [
  {name:'Semra',fruit:'İncir',emoji:'🟣',x:49,y:17,role:'İşbirliği sorumlusu'},
  {name:'Sude',fruit:'Karadut',emoji:'🫐',x:34,y:22,role:'Tasarım & editleme · Sosyal etkinlik planlama'},
  {name:'Betül',fruit:'Limon',emoji:'🍋',x:65,y:23,role:'Sosyal medya · Ağrı il temsilcisi'},
  {name:'Aleyna',fruit:'Nar',emoji:'🔴',x:23,y:34,role:'Sosyal medya · Reklam'},
  {name:'Zeynep',fruit:'Armut',emoji:'🍐',x:48,y:34,role:'Türkiye iletişim · Ankara il temsilcisi'},
  {name:'Azra',fruit:'Şeftali',emoji:'🍑',x:77,y:36,role:'Sosyal medya · Sözcü'},
  {name:'Sultan',fruit:'Elma',emoji:'🍎',x:16,y:50,role:'Web & dijital · Türkiye iletişim'},
  {name:'Özlem',fruit:'Kiraz',emoji:'🍒',x:36,y:48,role:'Reklam · Gaziantep il temsilcisi'},
  {name:'Nisa',fruit:'Domates',emoji:'🍅',x:62,y:46,role:'Sosyal etkinlik planlama · Kocaeli il temsilcisi'},
  {name:'Asu',fruit:'Böğürtlen',emoji:'🫐',x:84,y:54,role:'Reklam · Avrupa iletişim'},
  {name:'Taha',fruit:'Kivi',emoji:'🥝',x:24,y:66,role:'Web & dijital · YouTube'},
  {name:'Nisanur',fruit:'Vişne',emoji:'🍒',x:46,y:59,role:'Müzik alanı yönetimi · Arşiv'},
  {name:'Mehtap',fruit:'Üzüm',emoji:'🍇',x:69,y:64,role:'Sosyal etkinlik planlama · Avrupa iletişim'},
  {name:'Vildan',fruit:'Kavun',emoji:'🍈',x:39,y:74,role:'Avrupa iletişim'},
  {name:'Eren',fruit:'Mandalina',emoji:'🍊',x:59,y:74,role:'Müzik alanı yönetimi · Eskişehir il temsilcisi'}
];
const fruitContainer = document.getElementById('fruits');
members.forEach(member => {
  const button = document.createElement('button');
  button.type = 'button'; button.className = 'fruit-button';
  button.style.left = member.x + '%'; button.style.top = member.y + '%';
  button.setAttribute('aria-label', member.name + ' — ' + member.fruit);
  button.setAttribute('aria-pressed', 'false'); button.dataset.name = member.name;
  const fruit = document.createElement('span'); fruit.setAttribute('aria-hidden', 'true'); fruit.textContent = member.emoji; button.append(fruit);
  button.addEventListener('click', () => {
    fruitContainer.querySelectorAll('button').forEach(item => item.setAttribute('aria-pressed', String(item === button)));
    document.getElementById('member-fruit').textContent = member.emoji;
    document.getElementById('member-name').textContent = member.name + ' · ' + member.fruit;
    document.getElementById('member-detail').textContent = member.role;
  });
  fruitContainer.append(button);
});
document.getElementById('year').textContent = new Date().getFullYear();
