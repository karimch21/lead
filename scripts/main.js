window.addEventListener('DOMContentLoaded', function () {
    const burger = document.querySelector('.burger');
    const menu = document.querySelector('.main-menu');

    if (burger && menu) {
        burger.addEventListener('click', function () {
            this.classList.toggle('burger_active');
            menu.classList.toggle('main-menu_active');
        });
    }
});