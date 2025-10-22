document.addEventListener("DOMContentLoaded", function () {
    // Animasi gambar profil saat halaman dimuat
    const img = document.querySelector(".animated-img");
    setTimeout(() => (img.style.opacity = "1"), 300);

    // Pesan selamat datang (fade out setelah 5 detik)
    const welcomeMsg = document.getElementById("welcomeMsg");
    setTimeout(() => (welcomeMsg.style.display = "none"), 5000);

    // Validasi form kontak
    const contactForm = document.getElementById("contactForm");
    const contactAlert = document.getElementById("contactAlert");

    contactForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("emailContact").value.trim();
        const message = document.getElementById("message").value.trim();

        if (name === "" || !email.includes("@") || message === "") {
            contactAlert.classList.remove("d-none");
        } else {
            contactAlert.classList.add("d-none");
            alert("Pesan berhasil dikirim!");
            contactForm.reset();
        }
    });
});

document.addEventListener("DOMContentLoaded", () => {
    const img = document.querySelector(".animated-img");
    img.style.opacity = "0";
    img.style.transition = "opacity 1s ease-in-out";

    setTimeout(() => {
        img.style.opacity = "1";
    }, 300);
});

