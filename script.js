/* =========================================
   CUENTA REGRESIVA
   ========================================= */
const fechaBoda = new Date("Aug 29, 2026 20:00:00").getTime();

setInterval(function() {
    const ahora = new Date().getTime();
    const distancia = fechaBoda - ahora;

    const d = Math.floor(distancia / (1000 * 60 * 60 * 24));
    const h = Math.floor((distancia % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const m = Math.floor((distancia % (1000 * 60 * 60)) / (1000 * 60));
    const s = Math.floor((distancia % (1000 * 60)) / 1000);

    if (document.getElementById("dias")) {
        document.getElementById("dias").innerText = d.toString().padStart(2, '0');
        document.getElementById("horas").innerText = h.toString().padStart(2, '0');
        document.getElementById("minutos").innerText = m.toString().padStart(2, '0');
        document.getElementById("segundos").innerText = s.toString().padStart(2, '0');
    }
}, 1000);

/* =========================================
   GALERÍA SLIDER (CORREGIDO)
   ========================================= */
let currentIndex = 0;
const sliderTrack = document.querySelector('.slider-track');
const slides = document.querySelectorAll('.slider-item');
const totalSlides = slides.length;

function moverSlider(indice) {
    if (indice >= totalSlides) currentIndex = 0;
    else if (indice < 0) currentIndex = totalSlides - 1;
    else currentIndex = indice;

    // Movemos la cinta
    sliderTrack.style.transform = `translateX(-${currentIndex * 100}%)`;
    
    // Actualizamos los puntitos (dots) si existen
    const dots = document.querySelectorAll('.dot');
    dots.forEach((dot, i) => {
        dot.classList.toggle('active', i === currentIndex);
    });
}

// Botones Siguiente y Anterior
document.querySelector('.next').addEventListener('click', () => moverSlider(currentIndex + 1));
document.querySelector('.prev').addEventListener('click', () => moverSlider(currentIndex - 1));

// Auto-avance y Pausa
let autoPlay = setInterval(() => moverSlider(currentIndex + 1), 5000);

const contenedor = document.querySelector('.slider-container');
contenedor.addEventListener('mouseenter', () => clearInterval(autoPlay));
contenedor.addEventListener('mouseleave', () => {
    autoPlay = setInterval(() => moverSlider(currentIndex + 1), 5000);
});