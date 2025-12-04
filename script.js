let qr;

function generateQR() {
    const url = document.getElementById("urlInput").value.trim();
    const qrContainer = document.getElementById("qrcode");
    const downloadBtn = document.getElementById("downloadBtn");

    if (!url) {
        alert("Masukkan URL terlebih dahulu!");
        return;
    }

    // Reset QR
    qrContainer.innerHTML = "";

    // Generate QR basic
    qr = new QRCode(qrContainer, {
        text: url,
        width: 300,
        height: 300,
    });

    setTimeout(() => {
        const qrCanvas = qrContainer.querySelector("canvas");
        if (!qrCanvas) return;

        // Load background kayu
        const bg = new Image();
        bg.src = "./Background.jpeg"; // GitHub Pages friendly

        bg.onload = () => {
            const bgW = bg.width;
            const bgH = bg.height;

            // posisi QR (TUNING UNTUK PAS DI PAPAN)
            const qrSize = 335;
            const qrX = bgW * 0.22;
            const qrY = bgH * 0.37;

            // final canvas
            const out = document.createElement("canvas");
            out.width = bgW;
            out.height = bgH;

            const ctx = out.getContext("2d");

            // draw background kayu
            ctx.drawImage(bg, 0, 0, bgW, bgH);

            // draw QR di papan
            ctx.drawImage(qrCanvas, qrX, qrY, qrSize, qrSize);

            // Enable download
            downloadBtn.href = out.toDataURL("image/png");
            downloadBtn.style.display = "inline-flex";
        };
    }, 350);
}
