/* =====================================================
   GENIX STUDIO
   WHATSAPP CONFIGURATION
===================================================== */


/*
    GANTI NOMOR DI BAWAH DENGAN
    NOMOR WHATSAPP GENIX STUDIO

    Format:
    628xxxxxxxxxx

    Jangan menggunakan:
    +
    spasi
    -
*/


const whatsappNumber =
    "628XXXXXXXXXX";



/* =====================================================
   WHATSAPP MESSAGE
===================================================== */

const whatsappMessage = `

Halo Genix Studio 👋

Saya tertarik dengan paket Graduation Photography.

Saya ingin melihat demo kontrak dan
menanyakan ketersediaan jadwal.

Nama:
Paket:
Tanggal yang diinginkan:

Terima kasih.

`;



/* =====================================================
   CREATE WHATSAPP URL
===================================================== */

const whatsappURL =
    "https://wa.me/" +
    whatsappNumber +
    "?text=" +
    encodeURIComponent(
        whatsappMessage
    );



/* =====================================================
   BUTTON
===================================================== */

const whatsappButton =
    document.getElementById(
        "whatsappButton"
    );


if (whatsappButton) {

    whatsappButton.href =
        whatsappURL;

    whatsappButton.target =
        "_blank";

    whatsappButton.rel =
        "noopener noreferrer";

}
/* ==========================================
   IKHWAN LOADING SCRIPT
   ========================================== */

(function () {

    const loader = document.getElementById("ikhwan-loader");
    const progressBar = document.getElementById("ikhwan-progress-bar");

    // Cek apakah element tersedia
    if (!loader || !progressBar) {
        return;
    }


    let progress = 0;


    /* ==========================================
       ANIMASI PROGRESS
       ========================================== */

    const loading = setInterval(function () {

        /*
         * Progress dibuat sedikit acak
         * agar terlihat lebih natural
         */

        progress += Math.random() * 3 + 1;


        /* Jangan lebih dari 100% */

        if (progress >= 100) {

            progress = 100;

            clearInterval(loading);


            /*
             * Setelah mencapai 100%,
             * tunggu sebentar lalu hilangkan loading
             */

            setTimeout(function () {

                loader.classList.add("ikhwan-hidden");


                /*
                 * Hapus element setelah
                 * animasi fade selesai
                 */

                setTimeout(function () {

                    if (loader) {
                        loader.remove();
                    }

                }, 800);

            }, 300);

        }


        /* Update lebar progress bar */

        progressBar.style.width = progress + "%";


    }, 50);

})();