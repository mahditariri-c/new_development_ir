// ۱. انیمیشن اسکرول
const reveals = document.querySelectorAll('.reveal');
function reveal() {
    var windowHeight = window.innerHeight;
    reveals.forEach((element) => {
        var elementTop = element.getBoundingClientRect().top;
        if (elementTop < windowHeight - 100) {
            element.classList.add('active');
        }
    });
}
window.addEventListener('scroll', reveal);
reveal();

// ۲. منوی موبایل
const menuToggle = document.querySelector('.menu-toggle');
const navMenu = document.querySelector('nav ul');

menuToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
});

// ۳. دکمه بازگشت به بالا
const backToTopBtn = document.getElementById('backToTop');
window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
        backToTopBtn.style.display = 'block';
    } else {
        backToTopBtn.style.display = 'none';
    }
});
backToTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ۴. مدیریت فرم تماس (نمایش پیام موفقیت)
const contactForm = document.querySelector('.contact-form');
if(contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('پیام شما با موفقیت ارسال شد! (این یک پیام تستی است)');
        contactForm.reset();
    });
}
