document.querySelector('.slider').addEventListener('click', function(e) {
    e.preventDefault(); // Скасовуємо перехід за посиланням #
    
    const slides = document.querySelectorAll('.slide');
    let activeIndex = -1;

    // Шукаємо індекс поточного активного слайда
    slides.forEach((slide, index) => {
        if (slide.classList.contains('active')) {
            activeIndex = index;
        }
    });

    // Прибираємо активність у поточного
    slides[activeIndex].classList.remove('active');

    // Рахуємо індекс наступного слайда (якщо останній — повертаємося до першого)
    let nextIndex = (activeIndex + 1) % slides.length;

    // Додаємо клас активності наступному слайду
    slides[nextIndex].classList.add('active');
});