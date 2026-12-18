# Z Bakış — yeni web tasarımı

Z Bakış sanat topluluğu için hazırlanan mobil uyumlu ilk tasarım.

## İçerik

- HTML, CSS ve yalın JavaScript; derleme veya paket kurulumu gerekmez.
- Dört sanat alanı arasında geçiş yapan sekmeler.
- Etkileşimli meyve ağacı ve açılabilir ekip listesi.
- Mobil menü ve klavye desteği.
- Ana sayfada görsel tanıtım bölümü ve ayrı `z-bakis-nedir.html` hakkımızda sayfası.

## Docker ile çalıştırma

Mac veya Windows kullanıyorsanız [Docker Desktop](https://www.docker.com/products/docker-desktop/) kurulu ve açık olmalı. Linux'ta Docker Engine ve Docker Compose eklentisi yeterlidir.

İlk kez indiriyorsanız:

```sh
git clone https://github.com/Inanli-Bedir/Z-bakisi.git
cd Z-bakisi
docker compose up -d --build
```

Repo zaten bilgisayarınızdaysa proje klasöründe:

```sh
git pull
docker compose up -d --build
```

Tarayıcıda **http://localhost:4317** adresini açın. İlk çalıştırmada Nginx imajı indirilir.

HTML, CSS, JavaScript ve görseller yerel dosyalardan bağlanır. Tasarımda yaptığınız değişiklikleri tarayıcıyı yenileyerek görebilirsiniz.

Durdurmak için:

```sh
docker compose down
```

Çalışma durumunu ve günlükleri görmek için:

```sh
docker compose ps
docker compose logs web
```

4317 portu doluysa proje klasöründe `.env` dosyası oluşturup içine `PORT=4318` yazın; aynı başlatma komutuyla site http://localhost:4318 adresinden açılır.

`Cannot connect to the Docker daemon` hatası alırsanız Docker Desktop'ı açıp hazır olmasını bekleyin ve komutu tekrar çalıştırın.

## Docker olmadan yerel önizleme

```sh
python3 -m http.server 4317
```

Tarayıcıda http://localhost:4317 adresini açın.

`index.html` ve varlıklar repo kökündedir; statik web sunucusunda doğrudan çalışır.

## Bağlantılar

Katılım butonları mevcut Z Bakış başvuru formuna gider. Bu sürüm başvuru verilerini toplamaz. Yazı tipleri Google Fonts üzerinden yüklenir.

Tasarım yaklaşımı ve üretilen kolajın istemi için [tasarım notlarına](TASARIM-NOTLARI.md) bakın.
