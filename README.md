# 🎟️ BiletAl
> **Not:** 1. hafta proje tanıtım videosu, o hafta şehir dışında olduğum için geç yüklenmiştir. Anlayışınız için teşekkür ederim.

Etkinlik bileti satışı ve sorgulaması için geliştirilen web sitesi projesi. Ön yüz (HTML & CSS) iskeleti hazırdır; Node.js, Express ve MySQL ile veritabanı entegrasyonu ve JavaScript etkileşimleri üzerinde çalışılmaktadır.

## Sayfalar

- **Ana Sayfa (`index.html`):** Yatay kayan etkinlik vitrini ve etkinlik listesi.
- **Bilet Sorgulama (`bilet_sorgulama.html`):** Bilet kodu veya e-posta ile sorgulama; *Güncel Biletlerim* ve *Geçmiş Biletlerim* listeleri. Kayıt yoksa bilgilendirme notu gösterilir.
- **Giriş Yap (`giris.html`):** İkonlu giriş alanları ve odak halkalı kart tasarımı.
- **Üye Ol (`kayit_ol.html`):** Ad Soyad, e-posta, telefon, şifre, şifre tekrar ve onay kutusu.
- **İletişim (`iletisim.html`):** Destek e-postası (`destek@biletal.com`) ve mesaj formu.
- **Admin (`admin.html`):** Yönetim paneli iskeleti.

Tüm sayfalarda ortak üst menü ve logo kullanılır, mobil uyumluluk `@media` kurallarıyla sağlanır.

## Klasör Yapısı

```text
biletal/
├── index.html
├── bilet_sorgulama.html
├── giris.html
├── kayit_ol.html
├── iletisim.html
├── admin.html
├── README.md
├── css/
│   ├── style.css           # Ortak menü, logo ve genel stiller
│   ├── bilet_sorgulama.css
│   ├── giris.css
│   ├── kayit.css
│   ├── iletisim.css
│   └── admin.css
└── img/                    # Etkinlik görselleri
```

Ortak kurallar `style.css` içinde, her sayfanın kendine özgü tasarımı ayrı CSS dosyasında tutulur.

## Teknolojiler

- **Ön yüz:** HTML5, CSS3 (Flexbox, CSS Grid, `@media`)
- **Arka yüz (kurulum tamamlandı, entegrasyon sürüyor):** Node.js, Express, MySQL (`mysql2`)
- **Sırada:** İstemci tarafı JavaScript

## Çalıştırma

```bash
git clone https://github.com/belenay-oss/etkinlik-sitesi.git
cd etkinlik-sitesi
```

`index.html` dosyasını tarayıcıda açın veya VS Code **Live Server** eklentisiyle çalıştırın.

## Yol Haritası

- [x] HTML iskeletleri ve ortak üst menü
- [x] Sayfa bazlı CSS düzenleri
- [x] Node.js, Express ve MySQL geliştirme ortamı kurulumu
- [ ] Veritabanı oluşturma ve `mysql2` ile bağlantı
- [ ] Express sunucusu ve sayfaların veritabanından veri çekmesi
- [ ] İstemci tarafı JavaScript (vitrin geçişleri, şifre doğrulama, liste doldurma)
- [ ] Admin girişi için kimlik doğrulama ve yetki kontrolü
      
## Haftalık Proje Videoları

Haftalık proje videolarının tamamı: [Drive klasörü](https://drive.google.com/drive/folders/1ksxwHQ1AIBguvJk5pYp2TQIKODjXKk2z?usp=drive_link)

