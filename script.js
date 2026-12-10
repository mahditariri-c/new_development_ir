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

// ۴. نمایش پاپ‌آپ زیبا (Toast)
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

// ۵. ارسال فرم به Web3Forms (ارسال واقعی ایمیل)
const contactForm = document.getElementById('contactForm');
const submitBtn = document.getElementById('submitBtn');

if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault(); // جلوگیری از رفرش صفحه
        
        const originalText = submitBtn.innerText;
        submitBtn.innerText = 'در حال ارسال...';
        submitBtn.disabled = true;

        const formData = new FormData(contactForm);

        fetch('https://api.web3forms.com/submit', {
            method: 'POST',
            body: formData
        })
        .then(async (response) => {
            let json = await response.json();
            if (response.status == 200) {
                showToast('پیام شما با موفقیت ارسال شد. به زودی پاسخ می‌دهیم.');
                contactForm.reset();
            } else {
                console.log(json);
                showToast('مشکلی در ارسال پیام پیش آمد. لطفاً دوباره تلاش کنید.', true);
            }
        })
        .catch(error => {
            console.log(error);
            showToast('خطای شبکه! اتصال اینترنت خود را بررسی کنید.', true);
        })
        .finally(() => {
            submitBtn.innerText = originalText;
            submitBtn.disabled = false;
        });
    });
}
