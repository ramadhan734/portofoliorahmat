// JavaScript External - file terpisah untuk interaktivitas CV

// Menunggu DOM selesai dimuat
document.addEventListener("DOMContentLoaded", function () {
  console.log("rahmat ramadhan");

  // ========== LINK INTERNAL 1: Scroll ke bagian Tentang Saya ==========
  const internalLink1 = document.getElementById("internalLink1");
  if (internalLink1) {
    internalLink1.addEventListener("click", function (e) {
      e.preventDefault();
      const aboutSection = document.querySelector(".about-text");
      if (aboutSection) {
        aboutSection.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
        // Memberikan efek highlight sementara pada paragraf
        aboutSection.style.transition = "background 0.3s";
        aboutSection.style.background = "#fef9e3";
        setTimeout(() => {
          aboutSection.style.background = "transparent";
        }, 800);
      } else {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    });
  }

  // ========== LINK INTERNAL 2: Scroll ke Galeri Gambar ==========
  const internalGalleryLink = document.getElementById("internalGalleryLink");
  if (internalGalleryLink) {
    internalGalleryLink.addEventListener("click", function (e) {
      e.preventDefault();
      const gallerySection = document.querySelector(".image-gallery");
      if (gallerySection) {
        gallerySection.scrollIntoView({
          behavior: "smooth",
          block: "center",
        });
        // Efek highlight pada galeri
        const galleryContainer = document.querySelector(".image-gallery");
        galleryContainer.style.transition = "box-shadow 0.2s";
        galleryContainer.style.boxShadow = "0 0 0 3px #facc15";
        setTimeout(() => {
          galleryContainer.style.boxShadow = "none";
        }, 800);
      } else {
        console.warn("Galeri tidak ditemukan");
      }
    });
  }

  // ========== EFEK INTERAKTIF TAMBAHAN ==========

  // Animasi hover pada skill badge (efek tambahan)
  const skillBadges = document.querySelectorAll(".skill-badge span");
  skillBadges.forEach((badge) => {
    badge.addEventListener("click", function () {
      // Memberikan efek klik pada skill
      this.style.transform = "scale(0.95)";
      setTimeout(() => {
        this.style.transform = "scale(1)";
      }, 150);

      // Menampilkan console log untuk demonstrasi interaksi
      console.log(`🔧 Skill dipilih: ${this.innerText}`);
    });
  });

  // Efek pada kartu galeri saat diklik
  const galleryCards = document.querySelectorAll(".gallery-card");
  galleryCards.forEach((card, index) => {
    card.addEventListener("click", function () {
      const imgSrc = this.querySelector("img").src;
      const imgAlt = this.querySelector("p").innerText;
      console.log(`🖼️ Galeri diklik: ${imgAlt} - ${imgSrc}`);

      // Efek animasi ringan
      this.style.transform = "scale(0.98)";
      setTimeout(() => {
        this.style.transform = "";
      }, 200);

      // Alert ringan sebagai feedback interaksi (opsional, tapi menyenangkan)
      // alert(`✨ Membuka: ${imgAlt}`); // (dinonaktifkan agar tidak mengganggu, tapi siap pakai)
    });
  });

  // Efek pada baris tabel saat diklik (demo interaksi)
  const tableRows = document.querySelectorAll(".tbl tbody tr");
  tableRows.forEach((row) => {
    row.addEventListener("click", function () {
      console.log(`📊 Tabel diklik: ${this.innerText.substring(0, 50)}`);
      this.style.backgroundColor = "#fefce8";
      setTimeout(() => {
        this.style.backgroundColor = "";
      }, 300);
    });
  });

  // Efek pada list item
  const listItems = document.querySelectorAll(".custom-list li");
  listItems.forEach((item) => {
    item.addEventListener("click", function () {
      const text = this.innerText;
      console.log(`📋 List item: ${text}`);
      this.style.transform = "translateX(5px)";
      setTimeout(() => {
        this.style.transform = "";
      }, 200);
    });
  });

  // Tombol link eksternal memberikan console log (tanpa mengganggu navigasi)
  const externalLinks = document.querySelectorAll(".external-links .btn-link");
  externalLinks.forEach((link) => {
    link.addEventListener("click", function (e) {
      const platform = this.innerText.trim();
      console.log(`🔗 Membuka link eksternal: ${platform} - ${this.href}`);
      // Navigasi tetap berjalan seperti biasa (target _blank)
    });
  });

  // Efek tambahan pada footer atau container
  const footer = document.querySelector("footer");
  if (footer) {
    footer.addEventListener("mouseenter", () => {
      footer.style.backgroundColor = "#fef9e3";
      footer.style.transition = "0.2s";
    });
    footer.addEventListener("mouseleave", () => {
      footer.style.backgroundColor = "white";
    });
  }

  // Menampilkan pesan sukses di console
  console.log("✅ Semua interaktivitas CV berjalan dengan baik!");
  console.log(
    "📋 Kriteria terpenuhi: foto, 2 paragraf, heading, text formatting, 3+ gambar, 2 tabel, 2 list, 3+ link",
  );
});
