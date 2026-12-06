// bilt_db içindeki örnek verilere karşılık gelen geçici test listesi
const ornekBiletler = [
    {
        kod: "BLT-1001",
        eposta: "ahmet@ornek.com",
        etkinlik: "Açık Hava Konseri",
        tarih: "15.07.2026 - 21:00",
        koltuk: "B-12",
        durum: "aktif"
    },
    {
        kod: "BLT-0940",
        eposta: "ahmet@ornek.com",
        etkinlik: "Stand-Up Gecesi",
        tarih: "10.03.2026 - 20:00",
        koltuk: "A-05",
        durum: "gecmis"
    }
];

const sorguForm = document.getElementById("biletSorgulaForm");
const sorguGirdi = document.getElementById("sorguInput");
const guncelListe = document.getElementById("guncelBiletler");
const gecmisListe = document.getElementById("gecmisBiletler");

if (sorguForm) {
    sorguForm.addEventListener("submit", function (e) {
        e.preventDefault();

        const aranan = sorguGirdi.value.trim().toLowerCase();

        // Koda veya e-postaya göre eşleşen biletleri filtrele
        const bulunanlar = ornekBiletler.filter(bilet =>
            bilet.kod.toLowerCase() === aranan ||
            bilet.eposta.toLowerCase() === aranan
        );

        const guncel = bulunanlar.filter(b => b.durum === "aktif");
        const gecmis = bulunanlar.filter(b => b.durum === "gecmis");

        // Güncel biletleri ekrana yazdır
        if (guncel.length === 0) {
            guncelListe.innerHTML = "<p>Güncel bilet kaydı bulunamadı.</p>";
        } else {
            guncelListe.innerHTML = guncel.map(b => `
                <div class="liste-veri-satir">
                    <span><strong>${b.kod}</strong></span>
                    <span>${b.etkinlik}</span>
                    <span>${b.tarih}</span>
                    <span>Koltuk: ${b.koltuk}</span>
                    <span class="rozet-aktif">Aktif</span>
                </div>
            `).join("");
        }

        // Geçmiş biletleri ekrana yazdır
        if (gecmis.length === 0) {
            gecmisListe.innerHTML = "<p>Geçmiş bilet kaydı bulunamadı.</p>";
        } else {
            gecmisListe.innerHTML = gecmis.map(b => `
                <div class="liste-veri-satir satir-gecmis">
                    <span><strong>${b.kod}</strong></span>
                    <span>${b.etkinlik}</span>
                    <span>${b.tarih}</span>
                    <span>Koltuk: ${b.koltuk}</span>
                    <span class="rozet-gecmis">Geçmiş</span>
                </div>
            `).join("");
        }
    });
}