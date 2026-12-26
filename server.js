const express = require('express');
const path = require('path');
const crypto = require('crypto');
const db = require('./db');

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));
app.use('/img', express.static(path.join(__dirname, 'img')));

// Aktif oturumları bellekte tutar (sunucu yeniden başlayınca çıkış yapar)
const oturumlar = new Map();

function cookieOku(req, ad) {
    const cookieHeader = req.headers.cookie || '';
    for (const parca of cookieHeader.split(';')) {
        const [k, v] = parca.trim().split('=');
        if (k === ad) return v;
    }
    return null;
}

function sifreDogrula(girilenSifre, kayitliDeger) {
    if (!kayitliDeger) return false;

    if (kayitliDeger.includes(':')) {
        const [tuz, orijinalHash] = kayitliDeger.split(':');
        const yeniHash = crypto.scryptSync(girilenSifre, tuz, 64);
        const eskiHash = Buffer.from(orijinalHash, 'hex');
        return yeniHash.length === eskiHash.length && crypto.timingSafeEqual(yeniHash, eskiHash);
    }

    return girilenSifre === kayitliDeger;
}

function adminKontrol(req, res, next) {
    const sid = cookieOku(req, 'sid');
    const kullanici = sid ? oturumlar.get(sid) : null;
    if (!kullanici || kullanici.rol !== 'admin') {
        return res.status(403).json({ hata: 'Bu işlem için admin yetkisi gerekli' });
    }
    req.user = kullanici;
    next();
}

// 1. Giriş Ucu (Normal + Admin tek yerden)
app.post('/api/giris', (req, res) => {
    const { eposta, sifre } = req.body;

    const sql = 'SELECT id, ad_soyad, eposta, sifre, rol FROM kullanicilar WHERE eposta = ? LIMIT 1';
    db.query(sql, [eposta], (err, rows) => {
        if (err) {
            console.error('Giriş sorgu hatası:', err);
            return res.status(500).json({ hata: 'Sunucu hatası' });
        }

        if (!rows || rows.length === 0) {
            return res.status(401).json({ hata: 'E-posta veya şifre hatalı' });
        }

        const kullanici = rows[0];
        if (!sifreDogrula(sifre, kullanici.sifre)) {
            return res.status(401).json({ hata: 'E-posta veya şifre hatalı' });
        }

        const token = crypto.randomBytes(32).toString('hex');
        oturumlar.set(token, {
            id: kullanici.id,
            ad_soyad: kullanici.ad_soyad,
            eposta: kullanici.eposta,
            rol: kullanici.rol
        });

        res.setHeader('Set-Cookie', `sid=${token}; HttpOnly; SameSite=Lax; Path=/`);
        return res.json({ ok: true, rol: kullanici.rol });
    });
});

// 2. Oturum Kontrolü
app.get('/api/ben', (req, res) => {
    const sid = cookieOku(req, 'sid');
    const kullanici = sid ? oturumlar.get(sid) : null;
    if (!kullanici) return res.status(401).json({ hata: 'Giriş yapılmamış' });
    res.json(kullanici);
});

// 3. Çıkış Yapma
app.post('/api/cikis', (req, res) => {
    const sid = cookieOku(req, 'sid');
    if (sid) oturumlar.delete(sid);
    res.setHeader('Set-Cookie', 'sid=; HttpOnly; Path=/; Max-Age=0');
    res.json({ ok: true });
});

// Etkinlik listeleme (GET)
app.get('/etkinlikler', (req, res) => {
    const sql = 'SELECT * FROM etkinlikler';
    db.query(sql, (err, sonuclar) => {
        if (err) {
            console.error('Listeleme hatası:', err);
            return res.status(500).json({ mesaj: 'Etkinlikler getirilemedi!' });
        }
        res.json(sonuclar);
    });
});

// Sadece adminin etkinlik ekleyebileceği uç
app.post('/etkinlik-ekle', adminKontrol, (req, res) => {
    const { baslik, etkinlik_tarihi, fiyat, gorsel_url } = req.body;

    const sql = 'INSERT INTO etkinlikler (baslik, etkinlik_tarihi, fiyat, gorsel_url) VALUES (?, ?, ?, ?)';
    db.query(sql, [baslik, etkinlik_tarihi, fiyat, gorsel_url || null], (err) => {
        if (err) {
            console.error('Kayıt hatası:', err);
            return res.status(500).json({ basarili: false, mesaj: 'Veritabanına eklenemedi!' });
        }
        res.json({ basarili: true, mesaj: 'Etkinlik başarıyla veritabanına kaydedildi!' });
    });
});

app.listen(PORT, () => {
    console.log(`Sunucu ayakta! Takip et: http://localhost:${PORT}`);
});