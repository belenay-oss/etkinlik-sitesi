const iletisimForm = document.getElementById("iletisimForm");
const adSoyadInput = document.getElementById("iletisimAdSoyad");
const epostaInput = document.getElementById("iletisimEposta");
const konuInput = document.getElementById("iletisimKonu");
const mesajInput = document.getElementById("iletisimMesaj");
const formMesaj = document.getElementById("formMesaj");

function mesajGoster(metin, tur) {
    if (!formMesaj) return;
    formMesaj.textContent = metin;
    formMesaj.className = `form-mesaj ${tur}`;
}

if (iletisimForm) {
    iletisimForm.addEventListener("submit", function (e) {
        e.preventDefault();

        const adSoyad = adSoyadInput.value.trim();
        const eposta = epostaInput.value.trim();
        const konu = konuInput ? konuInput.value.trim() : "Genel";
        const mesaj = mesajInput.value.trim();

        if (adSoyad.split(" ").filter(Boolean).length < 2) {
            mesajGoster("Lütfen adınızı ve soyadınızı girin.", "hata");
            adSoyadInput.focus();
            return;
        }

        if (!eposta.includes("@") || !eposta.includes(".")) {
            mesajGoster("Lütfen geçerli bir e-posta adresi girin.", "hata");
            epostaInput.focus();
            return;
        }

        if (mesaj.length < 10) {
            mesajGoster("Lütfen en az 10 karakterlik bir mesaj yazın.", "hata");
            mesajInput.focus();
            return;
        }

        const yeniMesaj = {
            ad_soyad: adSoyad,
            eposta: eposta,
            konu: konu,
            mesaj: mesaj
        };

        console.log("iletisim_mesajlari tablosuna gönderilecek veri:", yeniMesaj);
        mesajGoster("Mesajınız alındı! En kısa sürede dönüş yapılacaktır.", "basari");
        iletisimForm.reset();
    });
}