import './style/style.scss';
import Swiper from 'swiper';
import { Pagination } from 'swiper/modules';
// import 'swiper/css';
// import 'swiper/css/pagination';
import { initFeedback } from './js/feedback';

document.addEventListener('DOMContentLoaded', () => {
    initFeedback();
    // здесь будут инициализации других модулей (Brands, Repairs и т.д.)


    // --- Логика "Читать далее" для текстового блока ---
    const textBlock = document.querySelector('.text-media__text');
    const readMoreWrapper = document.querySelector('.text-media__content .read-more');
    const readMoreBtn = readMoreWrapper ? readMoreWrapper.querySelector('.read-more__btn') : null;

    if (readMoreWrapper && textBlock && readMoreBtn) {
        readMoreWrapper.addEventListener('click', () => {
            // Переключаем активный класс у обертки (для поворота иконки)
            readMoreWrapper.classList.toggle('read-more--active');

            // Переключаем класс у самого текста (чтобы убрать ограничение по высоте или градиент)
            textBlock.classList.toggle('text-media__text--active');

            // Меняем текст кнопки в зависимости от состояния
            if (textBlock.classList.contains('text-media__text--active')) {
                readMoreBtn.textContent = 'Скрыть';
            } else {
                readMoreBtn.textContent = 'Читать далее';
            }
        });
    }

    sections.forEach(section => {
        const btn = section.querySelector('.read-more__btn');
        const list = section.querySelector('.brands__card');
        const container = section.querySelector('.read-more');

        if (btn && list && container) {
            btn.addEventListener('click', function() {
                list.classList.toggle('brands__card--active');
                container.classList.toggle('read-more--active');
                btn.textContent = list.classList.contains('brands__card--active') ? 'Скрыть' : 'Показать все';
            });
        }
    });

});

// let swiper = null;
let swipers = [];
const breakpoint = window.matchMedia('(max-width: 767px)');
const sections = document.querySelectorAll('.brands');

const enableSwipers = function() {
    const containers = document.querySelectorAll('.swiper');
    console.log(containers)

    containers.forEach(container => {
        const instance = new Swiper('.swiper', {
            modules: [Pagination],
            spaceBetween: 16,
            slidesPerView: 'auto',
            initialSlide: 0,
            pagination: {
                el: '.swiper-pagination',
                clickable: true,
            },
            on: {
                init: function() { console.log('swiper initialized'); },
                slideChange: function() { console.log('slide change'); }
            }
        });
        swipers.push(instance);
    });

};

const breakpointChecker = function() {
    if (breakpoint.matches) {
        if (swipers.length === 0) {
            return enableSwipers();
        }
    } else {
        if (swipers.length > 0) {
            swipers.forEach(s => s.destroy(true, true));
            swipers = [];
        }
    }
};

breakpoint.addEventListener('change', breakpointChecker);
breakpointChecker();
