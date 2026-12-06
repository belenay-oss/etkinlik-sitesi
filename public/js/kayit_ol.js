const kayitForm = document.getElementById("kayitForm");
const adSoyadInput = document.getElementById("kayitAdSoyad");
const epostaInput = document.getElementById("kayitEposta");
const sifreInput = document.getElementById("kayitSifre");
const sifreTekrarInput = document.getElementById("kayitSifreTekrar");
const formMesaj = document.getElementById("formMesaj");

function mesajGoster(metin, tur) {
    if (!formMesaj) return;
    formMesaj.textContent = metin;
    formMesaj.className = `form-mesaj ${tur}`;
}

if (kayitForm) {
    kayitForm.addEventListener("submit", function (e) {
        e.preventDefault();

        const adSoyad = adSoyadInput.value.trim();
        const eposta = epostaInput.value.trim();
        const sifre = sifreInput.value;
        const sifreTekrar = sifreTekrarInput.value;

        if (adSoyad.split(" ").filter(Boolean).length < 2) {
            mesajGoster("Lütfen adınızı ve soyadınızı eksiksiz girin.", "hata");
            adSoyadInput.focus();
            return;
        }

        if (!eposta.includes("@") || !eposta.includes(".")) {
            mesajGoster("Lütfen geçerli bir e-posta adresi girin.", "hata");
            epostaInput.focus();
            return;
        }

        if (sifre.length < 6) {
            mesajGoster("Şifre en az 6 karakter olmalıdır.", "hata");
            sifreInput.focus();
            return;
        }

        if (sifre !== sifreTekrar) {
            mesajGoster("Girdiğiniz şifreler birbiriyle eşleşmiyor!", "hata");
            sifreTekrarInput.focus();
            return;
        }

        const yeniKullanici = {
            ad_soyad: adSoyad,
            eposta: eposta,
            sifre: sifre
        };

        console.log("Veritabanına gönderilecek kayıt verisi:", yeniKullanici);
        mesajGoster(`Hoş geldin ${adSoyad}! Bilgilerin başarıyla doğrulandı.`, "basari");
        kayitForm.reset();
    });
}