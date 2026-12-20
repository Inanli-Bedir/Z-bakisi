# Z Bakış — web sitesi

Z Bakış sanat topluluğu için hazırlanan, mobil uyumlu statik web sitesi.

## Sayfalar

| Dosya | İçerik |
|---|---|
| `index.html` | Ana sayfa: tanıtım, Bizi tanı, Vizyon ve Değerler özeti, Meyve Ağacı |
| `z-bakis-nedir.html` | Z Bakış nedir? |
| `vizyon-ve-degerler.html` | Vizyon ve Değerler |
| `ekibimiz.html` | Ekibimiz |
| `aramizakatil.html` | Aramıza Katıl başvuru formu |

Ortak dosyalar: `style.css`, `navigation.js` (menü ve mobil menü), `app.js` (ana sayfa), `vizyon-ve-degerler.js`, `aramizakatil.js` (form) ve `assets/` (görseller ve logo).

## Yayına alma (deployment)

**Derleme gerekmez.** Paket kurulumu, `npm install` veya build adımı yoktur; dosyalar olduğu gibi yayınlanır.

**Yayın dizini:** repo kökü. Statik sunucuya yalnızca şu dosyaların yüklenmesi yeterlidir:

```
index.html  z-bakis-nedir.html  vizyon-ve-degerler.html  ekibimiz.html  aramizakatil.html
style.css  app.js  navigation.js  vizyon-ve-degerler.js  aramizakatil.js
assets/
```

`README.md`, `TASARIM-NOTLARI.md`, `Dockerfile`, `compose.yaml`, `.dockerignore` ve `.gitignore` sitenin parçası değildir; yayınlanmaları gerekmez.

**Alt alan adı (subdomain):** Tüm iç bağlantılar ve görsel yolları görelidir (`style.css`, `assets/...`, `ekibimiz.html`); kodda `localhost` veya sabit alan adı yoktur. Site, örneğin `yeni.zbakis.com.tr` gibi bir alt alan adının kök dizininde ek ayar olmadan çalışır. Ana sayfa `index.html` olduğundan sunucuda varsayılan dizin dosyası `index.html` olmalıdır.

**Ortam değişkenleri:** Yayın için gerekli ortam değişkeni yoktur. `.env` dosyası yalnızca yerel Docker önizlemesinde port değiştirmek için kullanılır (aşağıya bakın) ve repoya eklenmez.

**HTTPS:** Önerilir. Başvuru formu `https://api.web3forms.com` adresine gönderim yapar; yazı tipleri Google Fonts'tan yüklenir.

**Önbellek:** Sayfalar stil dosyasını sürüm etiketiyle yükler (`style.css?v=...`). `style.css` değiştiğinde beş HTML dosyasındaki etiketi de güncelleyin; böylece tarayıcılar eski stili göstermez. HTML dosyaları için sunucuda `Cache-Control: no-cache` kullanılması önerilir.

### Docker imajı ile yayınlama (isteğe bağlı)

`Dockerfile`, yalnızca site dosyalarını içeren bir Nginx imajı oluşturur:

```sh
docker build -t z-bakis-web .
docker run -d -p 8080:80 z-bakis-web
```

Konteyner 80 portunda sunar; alt alan adı ve HTTPS önündeki ters vekil sunucuda (reverse proxy) yapılandırılır.

## Başvuru formu

`aramizakatil.html` formu, `aramizakatil.js` içinden [Web3Forms](https://web3forms.com) servisine gönderilir. Erişim anahtarı `aramizakatil.js` dosyasındaki `WEB3FORMS_ACCESS_KEY` sabitindedir. Bu, Web3Forms'un tarayıcıda kullanılmak üzere tasarladığı herkese açık bir form anahtarıdır (canlı sitede de aynı şekilde yer alır); gönderimleri okumaya izin vermez. Başvuruların hangi e-posta adresine gideceği Web3Forms panelinden yönetilir. Anahtarı değiştirmek gerekirse yalnızca bu sabiti güncelleyin.

Form, yanıtları tarayıcıda taslak olarak saklar (`localStorage`); sunucu tarafında ek bir bileşen gerekmez.

## Yerel önizleme

### Docker ile

Mac veya Windows'ta [Docker Desktop](https://www.docker.com/products/docker-desktop/) kurulu ve açık olmalı. Linux'ta Docker Engine ve Docker Compose eklentisi yeterlidir.

```sh
git clone https://github.com/Inanli-Bedir/Z-bakisi.git
cd Z-bakisi
docker compose up -d --build
```

Tarayıcıda **http://localhost:4317** adresini açın. Dosyalar konteynere bağlandığından değişiklikler sayfa yenilenince görünür.

```sh
docker compose ps          # durum
docker compose logs web    # günlükler
docker compose down        # durdurma
```

4317 portu doluysa proje klasöründe `.env` dosyası oluşturup içine `PORT=4318` yazın; site http://localhost:4318 adresinden açılır.

`Cannot connect to the Docker daemon` hatası alırsanız Docker Desktop'ı açıp hazır olmasını bekleyin ve komutu tekrar çalıştırın.

### Docker olmadan

```sh
python3 -m http.server 4317
```

Tarayıcıda http://localhost:4317 adresini açın.

## Notlar

Tasarım yaklaşımı ve üretilen kolajın istemi için [tasarım notlarına](TASARIM-NOTLARI.md) bakın.
