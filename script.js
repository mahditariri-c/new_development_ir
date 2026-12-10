// ۱. انیمیشن اسکرول (نمایش نرم بخش‌ها)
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
reveal(); // اجرای اولیه

// ۲. منوی موبایل (باز و بسته کردن منو)
const menuToggle = document.querySelector('.menu-toggle');
const navMenu = document.querySelector('nav ul');

menuToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
});

// بستن منو هنگام کلیک روی لینک‌ها در موبایل
document.querySelectorAll('nav ul li a').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
    });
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

// ۴. آکاردئون سوالات متداول (FAQ)
const faqQuestions = document.querySelectorAll('.faq-question');
faqQuestions.forEach(question => {
    question.addEventListener('click', () => {
        const faqItem = question.parentElement;
        const answer = faqItem.querySelector('.faq-answer');
        
        // بستن بقیه سوالات
        document.querySelectorAll('.faq-item').forEach(item => {
            if (item !== faqItem) {
                item.classList.remove('active');
                item.querySelector('.faq-answer').style.maxHeight = null;
            }
        });

        // باز و بسته کردن سوال کلیک شده
        faqItem.classList.toggle('active');
        if (faqItem.classList.contains('active')) {
            answer.style.maxHeight = answer.scrollHeight + 'px';
        } else {
            answer.style.maxHeight = null;
        }
    });
});

// ۵. نمایش پاپ‌آپ زیبا (Toast Notification)
function showToast(message, isError = false) {
    const toast = document.getElementById('toast');
    const toastMessage = document.getElementById('toastMessage');
    
    toastMessage.innerText = message;
    
    if (isError) {
        toast.style.borderColor = '#ff4d4d';
        toast.querySelector('i').style.color = '#ff4d4d';
        toast.querySelector('i').className = 'fa-solid fa-circle-xmark';
    } else {
        toast.style.borderColor = 'var(--primary)';
        toast.querySelector('i').style.color = 'var(--primary)';
        toast.querySelector('i').className = 'fa-solid fa-circle-check';
    }

    toast.classList.add('show');
    setTimeout(() => {
        toast.classList.remove('show');
    }, 4000);
}

// ۶. مدیریت مدال (پاپ‌آپ) ثبت نظر
const modal = document.getElementById('reviewModal');
const openModalBtn = document.getElementById('openReviewModal');
const closeModalBtn = document.getElementById('closeReviewModal');

openModalBtn.addEventListener('click', () => {
    modal.style.display = 'flex';
});

closeModalBtn.addEventListener('click', () => {
    modal.style.display = 'none';
});

// بستن مدال با کلیک بیرون از آن
window.addEventListener('click', (e) => {
    if (e.target === modal) {
        modal.style.display = 'none';
    }
});

// ۷. ارسال فرم نظرات به Web3Forms
const reviewForm = document.getElementById('reviewForm');
const submitReviewBtn = document.getElementById('submitReviewBtn');

if (reviewForm) {
    reviewForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const originalText = submitReviewBtn.innerText;
        submitReviewBtn.innerText = 'در حال ارسال...';
        submitReviewBtn.disabled = true;

        const formData = new FormData(reviewForm);

        fetch('https://api.web3forms.com/submit', {
            method: 'POST',
            body: formData
        })
        .then(async (response) => {
            if (response.status == 200) {
                showToast('نظر شما ارسال شد و پس از تایید مدیریت نمایش داده می‌شود.');
                reviewForm.reset();
                modal.style.display = 'none'; // بستن پاپ‌آپ بعد از ارسال
            } else {
                showToast('مشکلی پیش آمد. دوباره تلاش کنید.', true);
            }
        })
        .catch(error => {
            showToast('خطای شبکه! اتصال خود را بررسی کنید.', true);
        })
        .finally(() => {
            submitReviewBtn.innerText = originalText;
            submitReviewBtn.disabled = false;
        });
    });
}

// ۸. ارسال فرم تماس اصلی به Web3Forms
const contactForm = document.getElementById('contactForm');
const submitBtn = document.getElementById('submitBtn');

if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const originalText = submitBtn.innerText;
        submitBtn.innerText = 'در حال ارسال...';
        submitBtn.disabled = true;

        const formData = new FormData(contactForm);

        fetch('https://api.web3forms.com/submit', {
            method: 'POST',
            body: formData
        })
        .then(async (response) => {
            if (response.status == 200) {
                showToast('پیام شما با موفقیت ارسال شد.');
                contactForm.reset();
            } else {
                showToast('مشکلی در ارسال پیام پیش آمد.', true);
            }
        })
        .catch(error => {
            showToast('خطای شبکه! اتصال اینترنت خود را بررسی کنید.', true);
        })
        .finally(() => {
            submitBtn.innerText = originalText;
            submitBtn.disabled = false;
        });
    });
}
