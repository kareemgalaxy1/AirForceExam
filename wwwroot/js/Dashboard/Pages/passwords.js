document.addEventListener('DOMContentLoaded', function() {
    const copyButtons = document.querySelectorAll('.copy-btn');
    const generateButtons = document.querySelectorAll('.btn-generate');
    const editButtons = document.querySelectorAll('.btn-edit');
    const examSearch = document.getElementById('examSearch');

    copyButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            const passwordText = this.previousElementSibling.textContent;
            navigator.clipboard.writeText(passwordText).then(() => {
                const originalSVG = this.innerHTML;
                this.innerHTML = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#2ecc71" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>';
                setTimeout(() => {
                    this.innerHTML = originalSVG;
                }, 2000);
            });
        });
    });

    generateButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            const passwordDisplay = this.closest('.password-card').querySelector('.password-text');
            const randomPass = Math.random().toString(36).substring(2, 10).toUpperCase();
            passwordDisplay.textContent = randomPass;
            passwordDisplay.style.animation = 'none';
            passwordDisplay.offsetHeight;
            passwordDisplay.style.animation = 'pulse 0.5s ease-in-out';
        });
    });

    editButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            const passwordDisplay = this.closest('.password-card').querySelector('.password-text');
            const currentPass = passwordDisplay.textContent;
            const newPass = prompt('أدخل كلمة المرور الجديدة:', currentPass);
            
            if (newPass && newPass.trim() !== '') {
                passwordDisplay.textContent = newPass.toUpperCase();
            }
        });
    });

    if (examSearch) {
        examSearch.addEventListener('input', function() {
            const searchTerm = this.value.toLowerCase();
            const cards = document.querySelectorAll('.password-card');
            
            cards.forEach(card => {
                const examTitle = card.querySelector('.exam-info h3').textContent.toLowerCase();
                if (examTitle.includes(searchTerm)) {
                    card.style.display = 'block';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    }
});

if (!document.getElementById('pulse-keyframes')) {
    const style = document.createElement('style');
    style.id = 'pulse-keyframes';
    style.innerHTML = `
        @keyframes pulse {
            0% { transform: scale(1); opacity: 1; }
            50% { transform: scale(1.1); opacity: 0.7; color: var(--red-soft); }
            100% { transform: scale(1); opacity: 1; }
        }
    `;
    document.head.appendChild(style);
}
