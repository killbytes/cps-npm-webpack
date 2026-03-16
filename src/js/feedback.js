export function initFeedback() {
    const body = document.querySelector('#body');
    const feedbackModal = document.querySelector('.feedback:not(.feedback-call)');
    const feedbackCallModal = document.querySelector('.feedback-call');
    const mobileMenu = document.querySelector('.mobile-menu');

    const openFeedbackBtns = document.querySelectorAll('.btn-messages');
    const openCallBtns = document.querySelectorAll('.btn-call');
    const openMenuBtn = document.querySelector('.btn-menu');

    const closeFeedbackBtn = feedbackModal.querySelector('.btn-close');
    const closeCallBtn = feedbackCallModal.querySelector('.btn-close');
    const closeMenuBtn = mobileMenu.querySelector('.btn-close');

    const toggleModal = (modal, className) => {
        modal.classList.toggle(className);
        // Опционально: блокируем скролл body при открытии модалки
        // body.style.overflow = modal.classList.contains(className) ? 'hidden' : 'visible';
    };

    openFeedbackBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            feedbackModal.classList.add('feedback_open');
            mobileMenu.classList.remove('mobile-menu_open'); // Закрываем меню, если открыли модалку
        });
    });

    openCallBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            feedbackCallModal.classList.add('feedback-call_open');
            mobileMenu.classList.remove('mobile-menu_open');
        });
    });

    if (openMenuBtn) {
        openMenuBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            mobileMenu.classList.add('mobile-menu_open');
        });
    }

    closeFeedbackBtn.addEventListener('click', () => feedbackModal.classList.remove('feedback_open'));
    closeCallBtn.addEventListener('click', () => feedbackCallModal.classList.remove('feedback-call_open'));
    closeMenuBtn.addEventListener('click', () => mobileMenu.classList.remove('mobile-menu_open'));

    document.addEventListener('click', (event) => {
        const target = event.target;

        if (!feedbackModal.contains(target) && !target.classList.contains('btn-messages')) {
            feedbackModal.classList.remove('feedback_open');
        }

        if (!feedbackCallModal.contains(target) && !target.classList.contains('btn-call')) {
            feedbackCallModal.classList.remove('feedback-call_open');
        }

        if (!mobileMenu.contains(target) && !target.classList.contains('btn-menu')) {
            mobileMenu.classList.remove('mobile-menu_open');
        }
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            feedbackModal.classList.remove('feedback_open');
            feedbackCallModal.classList.remove('feedback-call_open');
            mobileMenu.classList.remove('mobile-menu_open');
        }
    });
}