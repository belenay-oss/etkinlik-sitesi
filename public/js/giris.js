const girisForm = document.getElementById("girisForm");
const epostaInput = document.getElementById("girisEposta");
const sifreInput = document.getElementById("girisSifre");
const formMesaj = document.getElementById("formMesaj");

function mesajGoster(metin, tur) {
    if (!formMesaj) return;
    formMesaj.textContent = metin;
    formMesaj.className = `form-mesaj ${tur}`;
}

if (girisForm) {
    girisForm.addEventListener("submit", function (e) {
        e.preventDefault();

        const eposta = epostaInput.value.trim();
        const sifre = sifreInput.value;

        if (!eposta.includes("@") || !eposta.includes(".")) {
            mesajGoster("Lütfen geçerli bir e-posta adresi girin.", "hata");
            epostaInput.focus();
            return;
        }

        if (sifre.length < 1) {
            mesajGoster("Lütfen şifrenizi girin.", "hata");
            sifreInput.focus();
            return;
        }

        const girisVerisi = {
            eposta: eposta,
            sifre: sifre
        };

        console.log("Giriş isteği verisi:", girisVerisi);
        mesajGoster("Giriş bilgileri kontrol edildi! (Bir sonraki adımda veritabanından doğrulanacak)", "basari");
        girisForm.reset();
    });
}