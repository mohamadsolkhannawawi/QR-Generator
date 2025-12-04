let qr;

function generateQR() {
    const url = document.getElementById("urlInput").value.trim();
    const qrContainer = document.getElementById("qrcode");
    const downloadBtn = document.getElementById("downloadBtn");

    if (!url) {
        alert("Masukkan URL terlebih dahulu!");
        return;
    }

    qrContainer.innerHTML = "";

    // 1. Generate QR dasar (Resolusi Tinggi)
    // Kita buat 500x500 di sini agar sumbernya tajam, nanti dikecilkan saat ditempel.
    qr = new QRCode(qrContainer, {
        text: url,
        width: 500,
        height: 500,
        correctLevel: QRCode.CorrectLevel.H, // Menambah tingkat koreksi error agar QR lebih padat
    });

    setTimeout(() => {
        const qrCanvas = qrContainer.querySelector("canvas");
        if (!qrCanvas) return;

        const bg = new Image();
        // Pastikan ekstensi file (.png atau .jpg) sesuai dengan file asli di folder Anda
        bg.src = "./Background.png";

        bg.onload = () => {
            const bgW = bg.width;
            const bgH = bg.height;

            // === BAGIAN KOREKSI PRESISI ===

            // 1. Ukuran QR yang pas
            // Ukuran 310 terlalu kecil (banyak sisa putih).
            // Ukuran 430 adalah ukuran ideal untuk memenuhi area kertas tanpa keluar garis.
            const qrSize = 310;

            // 2. Posisi X (Horizontal) - OTOMATIS TENGAH
            // Rumus: (Lebar Background - Lebar QR) dibagi 2
            // Ini menjamin posisi kiri dan kanan seimbang presisi pixel.
            const qrX = (bgW - qrSize) / 2;

            // 3. Posisi Y (Vertikal)
            // Area kertas dimulai sekitar pixel ke-345 dari atas gambar.
            const qrY = 460;

            // === PROSES GAMBAR ===
            const out = document.createElement("canvas");
            out.width = bgW;
            out.height = bgH;

            const ctx = out.getContext("2d");

            // Gambar Background papan kayu
            ctx.drawImage(bg, 0, 0, bgW, bgH);

            // Tempelkan QR tepat di tengah koordinat yang sudah dihitung
            ctx.drawImage(qrCanvas, qrX, qrY, qrSize, qrSize);

            // Download output
            downloadBtn.href = out.toDataURL("image/png");
            downloadBtn.style.display = "inline-flex";
        };
    }, 300);
}
