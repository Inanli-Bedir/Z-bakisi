# Z Bakış — yeni tasarım taslağı

Mevcut site: https://www.zbakis.com.tr/index.html#nedir

Bu ilk tasarım; bağımsız sanat topluluğunu büyük tipografi, sade bir içerik akışı, gece laciverti ve kiremit tonlarıyla anlatır. Mevcut logo, topluluğun temel mesajı, ekip isimleri ve görevleri korunmuştur. Açılıştaki kolaj bu tasarım için üretilmiş kavramsal bir sanat görselidir.

## Mevcut sitede görülen tasarım fırsatları

- Uzun açıklamaları daha kısa, okunabilir bölümlere ayırmak.
- Çok sayıda kart yerine farklı bölümlere uygun yerleşimler kullanmak.
- Butonları tek bir görsel sistemde birleştirmek.
- Meyve ağacı fikrini klavye ile de kullanılabilen bir etkileşime dönüştürmek.
- Planlanan atölyeleri ve etkinlikleri mevcut bir program gibi sunmadan anlatmak.

## Bu sürümün kapsamı

- Mobil ve masaüstüne uyumlu ana sayfa.
- Klavye yön tuşlarını destekleyen dört sanat alanı sekmesi.
- Mevcut sitedeki 15 isim ve meyve eşleşmesini kullanan etkileşimli ağaç; seçim yapıldığında ekipteki görev gösterilir.
- Açılabilir tam ekip listesi, üye yolculuğu ve iletişim bölümü.
- Katılım butonları mevcut sitedeki gerçek başvuru sayfasını yeni sekmede açar. Başvuru verileri bu prototipte toplanmaz.
- Instagram bağlantıları mevcut ana sayfada belirtilen profile gider.

## Yerel kullanım

`index.html` dosyasını açabilir veya proje klasöründe `python3 -m http.server 4317` komutuyla yerel olarak sunabilirsiniz. Derleme veya paket kurulumu gerekmez. Yazı tipleri Google Fonts üzerinden yüklenir; bağlantı yokken sistem yazı tipleri kullanılır.

## Görsel üretimi

Yerleşik image_gen aracı kullanıldı. Nihai görsel: `assets/hero-art.webp`. WebP dosyası, üretilen PNG'nin web için sıkıştırılmış sürümüdür.

Kullanılan istem:

> Use case: stylized-concept. Asset type: hero art for a contemporary independent Turkish arts and literature collective website. Create an elevated editorial mixed-media collage, portrait 4:5 composition. A large classical white plaster bust in three-quarter view occupies the right-center, face looking left, with an enormous vermilion red-orange painted circular sun behind it. Below, scattered handwritten paper fragments (unreadable abstract handwriting), a deep cobalt blue rectangular color field, a delicate leafy fig branch, and paint textures on warm off-white art paper. Black and white torn archival photo of a hand holding a paintbrush on the left. Restrained Bauhaus meets contemporary art magazine, sophisticated tactile paper grain, authentic scissors-cut edges, gallery lighting, high contrast, uncluttered strong composition, generously spaced. Main colors midnight navy, red-orange, faded blue, ivory, leaf green. No legible text, no letters, no words, no logo, no UI, no watermark. This is a conceptual artwork, not a photograph of actual community members.
