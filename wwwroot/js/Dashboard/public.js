const btnMenu = document.getElementById('burger');
const aside = document.querySelector('aside');

btnMenu.addEventListener('change', function () {
    aside.classList.toggle('hidden');
    localStorage.setItem('asideHidden', aside.classList.contains('hidden'));
});

window.addEventListener('load', function () {
    const isHidden = localStorage.getItem('asideHidden') === 'true';
    if (isHidden) {
        aside.classList.add('hidden');
        btnMenu.checked = true;
    };
});

document.addEventListener("DOMContentLoaded", () => {
    const links = document.querySelectorAll("aside ul li a");
    const pageTitle = document.title.trim();
    const normalize = (text) => {
        return (text || "")
            .trim()
            .toLowerCase()
            .replace(/[أإآ]/g, "ا")
            .replace(/ى/g, "ي")
            .replace(/ة/g, "ه")
            .replace(/\s+/g, " ");
    };
    const normalizedTitle = normalize(pageTitle);
    links.forEach(link => {
        const p = link.querySelector("p");
        if (!p) return;
        const pText = normalize(p.textContent);
        link.classList.remove("active");
        if (normalizedTitle.includes(pText) || pText.includes(normalizedTitle)) {
            link.classList.add("active");
        };
    });
});