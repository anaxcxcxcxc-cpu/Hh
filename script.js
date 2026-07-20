// كلمة المرور
function checkPassword() {
    const pass = document.getElementById("password").value;

    if (pass === "4/12/2009") {
        document.getElementById("login").style.display = "none";
        document.getElementById("website").style.display = "block";
    } else {
        document.getElementById("error").innerHTML = "❌ كلمة المرور غير صحيحة";
    }
}

// تاريخ بداية العلاقة
const startDate = new Date("2024-06-01T00:00:00");

function updateCounter() {

    const now = new Date();

    const diff = now - startDate;

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));

    const years = Math.floor(days / 365);

    const months = Math.floor((days % 365) / 30);

    const remainingDays = (days % 365) % 30;

    document.getElementById("counter").innerHTML =
        "❤️ مرت " +
        years + " سنة و " +
        months + " شهر و " +
        remainingDays + " يوم ❤️";
}

setInterval(updateCounter, 1000);

updateCounter();

// تأثير بسيط لتكبير الصور عند الضغط
document.addEventListener("DOMContentLoaded", () => {
    const images = document.querySelectorAll(".gallery img");

    images.forEach(img => {
        img.addEventListener("click", () => {
            if (img.style.transform === "scale(1.2)") {
                img.style.transform = "scale(1)";
            } else {
                img.style.transform = "scale(1.2)";
            }
            img.style.transition = "0.3s";
        });
    });
});