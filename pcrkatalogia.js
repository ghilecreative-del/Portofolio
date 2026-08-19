function orderPackage(packageName, price) {

  const phoneNumber = "6281376119087";

  const message =
    `Halo Katalogia, saya tertarik dengan ${packageName} (${price}).\n\n` +
    `Saya ingin menanyakan lebih lanjut mengenai paket tersebut.`;

  const whatsappURL =
    `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

  window.open(
    whatsappURL,
    "_blank"
  );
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