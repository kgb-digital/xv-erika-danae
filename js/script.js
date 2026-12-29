// Animaciones al hacer scroll
AOS.init({ duration: 800, once: true });

// Elementos principales
const pantallaSobre = document.getElementById('pantallaSobre');
const sobre = document.getElementById('sobre');
const btnSello = document.getElementById('btnSello');
const btnMusica = document.getElementById('btnMusica');
const btnPlayCard = document.getElementById('btnPlayCard');
const ondasAudio = document.getElementById('ondasAudio');
const audio = document.getElementById('musicaFondo');

let reproduciendo = false;
let intervaloFade = null;

function fadeInAudio() {
    clearInterval(intervaloFade);
    audio.volume = 0;
    audio.play().catch(err => console.log('Autoplay bloqueado:', err));
    let vol = 0;
    intervaloFade = setInterval(() => {
        if (vol < 0.6) {
            vol += 0.05;
            audio.volume = Math.min(vol, 0.6);
        } else {
            clearInterval(intervaloFade);
        }
    }, 150);
}

function alternarMusica() {
    if (!reproduciendo) {
        reproduciendo = true;
        ondasAudio.classList.add('activas');
        btnMusica.classList.add('girando');
        btnPlayCard.textContent = '❚❚';
        fadeInAudio();
    } else {
        reproduciendo = false;
        clearInterval(intervaloFade);
        ondasAudio.classList.remove('activas');
        btnMusica.classList.remove('girando');
        btnPlayCard.textContent = '▶';
        audio.pause();
    }
}

// Al tocar el sello dorado del sobre
btnSello.addEventListener('click', () => {
    sobre.classList.add('abierto');           // Abre solapa 3D y sube la tarjeta
    if (!reproduciendo) alternarMusica();     // Inicia la música de fondo
    setTimeout(() => {
        pantallaSobre.classList.add('cerrada'); // Desvanece el sobre y muestra la web
        btnMusica.classList.remove('oculto');   // Muestra el botón flotante
    }, 1450);
});

btnMusica.addEventListener('click', alternarMusica);
btnPlayCard.addEventListener('click', alternarMusica);

// Carrusel Swiper
new Swiper('.mi-carrusel', {
    slidesPerView: 1.2,
    spaceBetween: 14,
    pagination: { el: '.swiper-pagination', clickable: true }
});

// Cuenta regresiva (30 de Enero de 2027, 6:30 pm)
const fechaEvento = new Date('2027-01-30T18:30:00').getTime();
function actualizarContador() {
    const ahora = new Date().getTime();
    const dif = fechaEvento - ahora;
    if (dif <= 0) return;

    const dias = Math.floor(dif / (1000 * 60 * 60 * 24));
    const horas = Math.floor((dif % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutos = Math.floor((dif % (1000 * 60 * 60)) / (1000 * 60));
    const segundos = Math.floor((dif % (1000 * 60)) / 1000);

    document.getElementById('dias').textContent = String(dias).padStart(2, '0');
    document.getElementById('horas').textContent = String(horas).padStart(2, '0');
    document.getElementById('minutos').textContent = String(minutos).padStart(2, '0');
    document.getElementById('segundos').textContent = String(segundos).padStart(2, '0');
}
actualizarContador();
setInterval(actualizarContador, 1000);

// Lightbox de fotos
const lightbox = document.getElementById('lightbox');
const imagenLightbox = document.getElementById('imagenLightbox');
const cerrarLightbox = document.getElementById('cerrarLightbox');
document.querySelectorAll('.mi-carrusel .swiper-slide img').forEach(foto => {
    foto.addEventListener('click', () => {
        imagenLightbox.src = foto.src;
        lightbox.classList.add('activo');
    });
});
const ocultarLightbox = () => lightbox.classList.remove('activo');
cerrarLightbox.addEventListener('click', ocultarLightbox);
lightbox.addEventListener('click', e => { if (e.target === lightbox) ocultarLightbox(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') ocultarLightbox(); });

// Destellos dorados flotando
const canvas = document.getElementById('canvasDestellos');
const ctx = canvas.getContext('2d');
function ajustarCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
ajustarCanvas();
window.addEventListener('resize', ajustarCanvas);

const destellos = Array.from({ length: 45 }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    r: Math.random() * 2.2 + 0.8,
    vy: Math.random() * 0.4 + 0.15,
    vx: (Math.random() - 0.5) * 0.3,
    o: Math.random(),
    p: Math.random() * 0.015 + 0.005
}));

function animarDestellos() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    destellos.forEach(d => {
        d.y -= d.vy;
        d.x += d.vx;
        d.o += d.p;
        if (d.o >= 1 || d.o <= 0.15) d.p = -d.p;
        if (d.y < -10) { d.y = canvas.height + 10; d.x = Math.random() * canvas.width; }
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(243, 229, 171, ${d.o})`;
        ctx.shadowBlur = 8;
        ctx.shadowColor = '#d4af37';
        ctx.fill();
    });
    requestAnimationFrame(animarDestellos);
}
animarDestellos();