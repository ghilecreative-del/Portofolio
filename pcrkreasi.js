/* =========================================
   WHATSAPP CONFIGURATION
========================================= */

// Ganti dengan nomor WhatsApp Anda
// Gunakan format internasional tanpa + dan tanpa spasi
const whatsappNumber = "628XXXXXXXXXX";


/* =========================================
   PACKAGE CARDS
========================================= */

const packageCards = document.querySelectorAll(".price-card");

packageCards.forEach((card) => {

    card.addEventListener("click", () => {

        const packageName = card.dataset.package;
        const packagePrice = card.dataset.price;

        const message =
`Halo, saya tertarik menggunakan jasa sewa drone pilot.

Paket: ${packageName}
Harga: ${packagePrice}

Saya ingin mengetahui detail dan ketersediaan jadwal untuk paket tersebut. Terima kasih.`;

        const whatsappURL =
            `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

        window.open(whatsappURL, "_blank");

    });

});


/* =========================================
   SOFT MOUSE EFFECT
========================================= */

packageCards.forEach((card) => {

    card.addEventListener("mousemove", (e) => {

        const rect = card.getBoundingClientRect();

        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = ((y - centerY) / centerY) * -2;
        const rotateY = ((x - centerX) / centerX) * 2;

        card.style.transform =
            `translateY(-8px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;

    });


    card.addEventListener("mouseleave", () => {

        card.style.transform = "";

    });

});
(function () {

    const loader = document.getElementById("ikhwan-loader");
    const progressBar = document.getElementById("ikhwan-progress-bar");

    if (!loader || !progressBar) {
        return;
    }

    let progress = 0;

    const loading = setInterval(function () {

        // Kecepatan loading
        progress += Math.random() * 3 + 1;

        // Maksimal 100%
        if (progress >= 100) {

            progress = 100;

            clearInterval(loading);

            // Tunggu sebentar setelah mencapai 100%
            setTimeout(function () {

                loader.classList.add("ikhwan-hidden");

                // Hapus loader setelah animasi selesai
                setTimeout(function () {
                    loader.remove();
                }, 800);

            }, 300);
        }

        // Update progress bar
        progressBar.style.width = progress + "%";

    }, 50);

})();