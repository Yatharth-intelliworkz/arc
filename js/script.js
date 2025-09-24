


// Simple scroll listener
        window.addEventListener('scroll', function() {
            const header = document.getElementById('header');
            const scrollPosition = window.scrollY;
            
            if (scrollPosition > 50) {
                header.classList.add('glass-effect');
            } else {
                header.classList.remove('glass-effect');
            }
        });
// counter
document.addEventListener("DOMContentLoaded", () => {
    const counters = document.querySelectorAll(".count");

    const startCounter = (counter) => {
        const number = parseInt(counter.getAttribute("data-count").replace(/,/g, ""), 10);
        const suffix = counter.getAttribute("data-suffix") || "";
        let count = 0;

        const duration = 2000; // ms
        const startTime = performance.now();

        const updateCount = (now) => {
            const elapsed = now - startTime;
            const progress = Math.min(elapsed / duration, 1);

            count = Math.floor(progress * number);

            counter.textContent = count.toLocaleString() + suffix;

            if (progress < 1) {
                requestAnimationFrame(updateCount);
            } else {
                counter.textContent = number.toLocaleString() + suffix; // final value
            }
        };

        requestAnimationFrame(updateCount);
    };

    // Observe each counter instead of section
    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                startCounter(entry.target);
            } else {
                // reset when leaving viewport
                entry.target.textContent = "0";
            }
        });
    }, { threshold: 0.5 }); // trigger when 50% visible

    counters.forEach(counter => observer.observe(counter));
});
// counter

// hero slider
const $hero = $('.hero_slider_for');
const $navItems = $('.hero_slider_nav .nav-item');
const total = $navItems.length;
let current = 0;

// Helper: show only the current nav item
function renderNav() {
    $navItems.removeClass('active').hide()
        .eq(current).addClass('active').show();
}

// Get transform-origin from nav-item position
function setTransformOrigin($slide, $nav) {
    const navRect = $nav[0].getBoundingClientRect();
    const heroRect = $hero[0].getBoundingClientRect();

    const originX = ((navRect.left + navRect.width / 2) - heroRect.left) / heroRect.width * 100;
    const originY = ((navRect.top + navRect.height / 2) - heroRect.top) / heroRect.height * 100;

    $slide.css('transform-origin', `${originX}% ${originY}%`);
}

// Init hero slider
$hero.slick({
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: false,
    fade: true,
    adaptiveHeight: true,
    speed: 600,
    cssEase: 'ease-in-out'
});

// Nav click → animate hero
$('.hero_slider_nav').on('click', '.nav-item', function (e) {
    e.preventDefault();
    const next = (current + 1) % total;

    const $nextSlide = $hero.find('.slick-slide[data-slick-index="' + next + '"]');
    setTransformOrigin($nextSlide, $(this));

    // Add animating class for effect
    $nextSlide.addClass('animating');

    current = next;
    renderNav();
    $hero.slick('slickGoTo', next);
});

// Keep nav in sync after slide
$hero.on('afterChange', function (e, slick, index) {
    current = index;
    renderNav();

    // remove animation class after transition
    $hero.find('.slick-current').removeClass('animating');
});

// First render
renderNav();

// hero slider
// inds slider
$('.inds_slider').slick({
    infinite: true,
    slidesToShow: 6,
    slidesToScroll: 1,
    dots: true,
    arrows:false,
});
// partner_sldier
$('.partner_slider').slick({
    infinite: true,
    slidesToShow: 6,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 0,   // removes the delay
    speed: 4000,        // higher = slower scroll
    cssEase: 'linear',  // smooth continuous motion
    dots: false,
    arrows: false
});
$('.tech_slider').slick({
    infinite: false,
    slidesToShow: 3,
    slidesToScroll: 1,
    dots: true,
    arrows:false,
});
$('.testi_slider').slick({
    infinite: false,
    slidesToShow: 3,
    slidesToScroll: 1,
    dots: true,
    arrows:false,
});

// intersection observer
document.addEventListener('DOMContentLoaded', () => {
        // Array of proced boxes and their corresponding SVGs
        const procedBoxes = [
            { box: document.querySelector('.proced_box.proced_1'), svgId: 'proced-1-svg' },
            { box: document.querySelector('.proced_box.proced_2'), svgId: 'proced-2-svg' },
            { box: document.querySelector('.proced_box.proced_3'), svgId: 'proced-3-svg' },
            { box: document.querySelector('.proced_box.proced_4'), svgId: 'proced-4-svg' }
        ];

        const observer = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                const box = entry.target;
                const svgId = procedBoxes.find(p => p.box === box).svgId;
                const svg = document.querySelector(`#${svgId} .draw-path`);

                if (entry.isIntersecting) {
                    if (svg) {
                        const length = svg.getTotalLength();
                        svg.style.strokeDasharray = length;
                        svg.style.strokeDashoffset = length;
                        svg.classList.add('animate-draw');
                    }
                } else {
                    if (svg) {
                        svg.classList.remove('animate-draw');
                        svg.style.strokeDasharray = '';
                        svg.style.strokeDashoffset = '';
                    }
                }
            });
        }, { threshold: 0.5 }); // Triggers when 50% of the element is visible

        procedBoxes.forEach(item => {
            if (item.box) {
                observer.observe(item.box);
            } else {
                console.error(`Element for ${item.svgId} not found`);
            }
        });
    });