const menuIcon = document.querySelector('.menu-icon'),
      header = document.querySelector('.header'),
      body = document.querySelector('body');

if (menuIcon && header && body) {
    menuIcon.addEventListener('click', () => {
        menuIcon.classList.toggle('menu-icon--active');
        header.classList.toggle('header--mobile');
        body.classList.toggle('no-scroll');
    });
}

// Slider with arrows
const sliderArrows = document.querySelector('.slider-arrows');

if (sliderArrows) {
    const slidesArrows = sliderArrows.querySelectorAll('.slider-arrows__item');
    const prev = sliderArrows.querySelector('.slider-arrows__arrow--left');
    const next = sliderArrows.querySelector('.slider-arrows__arrow--right');

    if (slidesArrows.length) {
        let slideIndex = 0;
        let arrowsTimer;

        function showSliderArrows(step = 0) {
            slideIndex = (slideIndex + step + slidesArrows.length) % slidesArrows.length;

            slidesArrows.forEach((slide, index) => {
                slide.style.display = index === slideIndex ? 'block' : 'none';
            });
        }

        function startArrowsAutoplay() {
            stopArrowsAutoplay();
            if (slidesArrows.length > 1) {
                arrowsTimer = setInterval(() => showSliderArrows(1), 4000);
            }
        }

        function stopArrowsAutoplay() {
            clearInterval(arrowsTimer);
        }

        prev?.addEventListener('click', () => {
            showSliderArrows(-1);
            startArrowsAutoplay();
        });

        next?.addEventListener('click', () => {
            showSliderArrows(1);
            startArrowsAutoplay();
        });

        sliderArrows.addEventListener('mouseenter', stopArrowsAutoplay);
        sliderArrows.addEventListener('mouseleave', startArrowsAutoplay);
        sliderArrows.addEventListener('focusin', stopArrowsAutoplay);
        sliderArrows.addEventListener('focusout', startArrowsAutoplay);

        showSliderArrows();
        startArrowsAutoplay();
    }
}

// Slider with dots
const sliderDots = document.querySelector('.slider-dots');

if (sliderDots) {
    const slidesDots = sliderDots.querySelectorAll('.slider-dots__item');
    const wrapperDots = sliderDots.querySelector('.slider-dots__nav');

    if (slidesDots.length && wrapperDots) {
        const dots = [];
        let slideIndexDots = 0;
        let dotsTimer;

        function showSlideDots(index) {
            slideIndexDots = (index + slidesDots.length) % slidesDots.length;

            slidesDots.forEach((slide, i) => {
                slide.style.display = i === slideIndexDots ? 'block' : 'none';
            });

            dots.forEach((dot, i) => {
                dot.classList.toggle('slider-dots__nav-item--active', i === slideIndexDots);
                dot.setAttribute('aria-current', i === slideIndexDots ? 'true' : 'false');
            });
        }

        function startDotsAutoplay() {
            stopDotsAutoplay();
            if (slidesDots.length > 1) {
                dotsTimer = setInterval(() => showSlideDots(slideIndexDots + 1), 4000);
            }
        }

        function stopDotsAutoplay() {
            clearInterval(dotsTimer);
        }

        slidesDots.forEach((slide, index) => {
            const dot = document.createElement('button');
            dot.type = 'button';
            dot.dataset.slideTo = index;
            dot.classList.add('slider-dots__nav-item');
            dot.setAttribute('aria-label', `Show slide ${index + 1}`);
            dot.addEventListener('click', () => {
                showSlideDots(index);
                startDotsAutoplay();
            });
            wrapperDots.append(dot);
            dots.push(dot);
        });

        sliderDots.addEventListener('mouseenter', stopDotsAutoplay);
        sliderDots.addEventListener('mouseleave', startDotsAutoplay);
        sliderDots.addEventListener('focusin', stopDotsAutoplay);
        sliderDots.addEventListener('focusout', startDotsAutoplay);

        showSlideDots(0);
        startDotsAutoplay();
    }
}

// Pause automatic sliders 
document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
        return;
    }
});
