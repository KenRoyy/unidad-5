const slides = document.querySelectorAll('.slide');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const progressBar = document.getElementById('progressBar');
let currentSlide = 0;

function showSlide(index) {
	if (index < 0) index = slides.length - 1;
	if (index >= slides.length) index = 0;
	slides.forEach((slide, i) => {
		slide.classList.toggle('active', i === index);
	});
	currentSlide = index;
	updateProgressBar();
}

function updateProgressBar() {
	const percent = (currentSlide) / (slides.length - 1) * 100;
	progressBar.style.width = percent + '%';
}

prevBtn.addEventListener('click', () => {
	showSlide(currentSlide - 1);
});

nextBtn.addEventListener('click', () => {
	showSlide(currentSlide + 1);
});

document.addEventListener('keydown', (e) => {
	if (e.key === 'ArrowLeft') {
		showSlide(currentSlide - 1);
	} else if (e.key === 'ArrowRight') {
		showSlide(currentSlide + 1);
	}
});

// Inicializar barra de progreso
updateProgressBar();

