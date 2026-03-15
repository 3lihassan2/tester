// تأثيرات الأنيميشن للإدخالات
const inputs = document.querySelectorAll('.login-box input');

inputs.forEach(input => {
    input.addEventListener('focus', function() {
        this.parentElement.classList.add('input-focused');
    });
    
    input.addEventListener('blur', function() {
        this.parentElement.classList.remove('input-focused');
    });
    
    // تأثير الكتابة
    input.addEventListener('input', function() {
        if (this.value.length > 0) {
            this.style.transform = 'scale(1.01)';
        } else {
            this.style.transform = 'scale(1)';
        }
    });
});

// تأثير تسجيل الدخول
document.getElementById('loginForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const loginBtn = this.querySelector('.login-btn');
    const originalText = loginBtn.textContent;
    
    // تأثير التحميل
    loginBtn.textContent = 'جاري التحميل...';
    loginBtn.style.background = 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)';
    loginBtn.style.opacity = '0.7';
    loginBtn.disabled = true;
    
    // محاكاة عملية تسجيل الدخول
    setTimeout(() => {
        loginBtn.textContent = '✓ تم بنجاح!';
        loginBtn.style.background = 'linear-gradient(135deg, #11998e 0%, #38ef7d 100%)';
        loginBtn.style.opacity = '1';
        
        // إضافة تأثير الاهتزاز للنجاح
        loginBtn.style.animation = 'successPulse 0.5s ease';
        
        setTimeout(() => {
            loginBtn.textContent = originalText;
            loginBtn.style.background = 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)';
            loginBtn.disabled = false;
            loginBtn.style.animation = '';
        }, 2000);
    }, 1500);
});

// تأثير زر إنشاء حساب
document.querySelector('.create-account-btn').addEventListener('click', function() {
    this.style.transform = 'scale(0.95)';
    
    setTimeout(() => {
        this.style.transform = 'scale(1)';
        
        // إنشاء تأثير الجزيئات
        createParticles(this);
        
        setTimeout(() => {
            alert('سيتم فتح نموذج إنشاء حساب جديد');
        }, 300);
    }, 100);
});

// دالة إنشاء تأثير الجزيئات
function createParticles(element) {
    const rect = element.getBoundingClientRect();
    const particleCount = 15;
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.cssText = `
            position: fixed;
            width: 8px;
            height: 8px;
            background: linear-gradient(135deg, #11998e, #38ef7d);
            border-radius: 50%;
            pointer-events: none;
            z-index: 9999;
            left: ${rect.left + rect.width / 2}px;
            top: ${rect.top + rect.height / 2}px;
        `;
        
        document.body.appendChild(particle);
        
        const angle = (Math.PI * 2 * i) / particleCount;
        const velocity = 100;
        const tx = Math.cos(angle) * velocity;
        const ty = Math.sin(angle) * velocity;
        
        particle.animate([
            { transform: 'translate(0, 0) scale(1)', opacity: 1 },
            { transform: `translate(${tx}px, ${ty}px) scale(0)`, opacity: 0 }
        ], {
            duration: 800,
            easing: 'cubic-bezier(0, .9, .57, 1)'
        }).onfinish = () => particle.remove();
    }
}

// تأثير الماوس على الصندوق
const loginBox = document.querySelector('.login-box');

loginBox.addEventListener('mousemove', function(e) {
    const rect = this.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    const rotateX = (y - centerY) / 20;
    const rotateY = (centerX - x) / 20;
    
    this.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-5px)`;
});

loginBox.addEventListener('mouseleave', function() {
    this.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
});

// تأثير الكتابة المتحرك
const tagline = document.querySelector('.tagline');
const text = tagline.textContent;
tagline.textContent = '';
let index = 0;

function typeWriter() {
    if (index < text.length) {
        tagline.textContent += text.charAt(index);
        index++;
        setTimeout(typeWriter, 50);
    }
}

// بدء تأثير الكتابة بعد تحميل الصفحة
setTimeout(typeWriter, 500);

// تأثير التمرير على الروابط
const links = document.querySelectorAll('a');
links.forEach(link => {
    link.addEventListener('mouseenter', function() {
        this.style.transition = 'all 0.3s ease';
    });
});

// إضافة تأثير الموجة عند النقر
document.addEventListener('click', function(e) {
    const ripple = document.createElement('div');
    ripple.className = 'ripple';
    ripple.style.cssText = `
        position: fixed;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.5);
        width: 20px;
        height: 20px;
        pointer-events: none;
        z-index: 9999;
        left: ${e.clientX - 10}px;
        top: ${e.clientY - 10}px;
    `;
    
    document.body.appendChild(ripple);
    
    ripple.animate([
        { transform: 'scale(0)', opacity: 1 },
        { transform: 'scale(10)', opacity: 0 }
    ], {
        duration: 600,
        easing: 'ease-out'
    }).onfinish = () => ripple.remove();
});
