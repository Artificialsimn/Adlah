const navbarisasi = document.querySelector(".navbar-nav");

document.querySelector("#aja").onclick = (e) => {
  navbarisasi.classList.toggle("active");
  e.preventDefault(); // Mencegah loncat ke atas saat diklik
};

const hamburger = document.querySelector("#aja");

document.addEventListener("click", function (e) {
  if (!hamburger.contains(e.target) && !navbarisasi.contains(e.target)) {
    navbarisasi.classList.remove("active");
  }
});

const reveals = document.querySelectorAll(".konten, .kronten");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        // 2. Tambahkan class 'active' kalau elemennya terlihat di layar
        entry.target.classList.add("active");
      } else {
        // Hapus baris di bawah kalau ingin animasi cuma jalan 1 kali saja
        entry.target.classList.remove("active");
      }
    });
  },
  {
    threshold: 0.1, // 10% elemen terlihat, animasi langsung jalan
  },
);

// 3. Beritahu observer untuk mengawasi setiap elemen reveal satu-satu
reveals.forEach((el) => observer.observe(el));
