document.addEventListener('DOMContentLoaded', function() {
    const accountCards = document.querySelectorAll('.account-card-large');
    
    accountCards.forEach(card => {
        const name = card.getAttribute('data-name');
        const placeholder = card.querySelector('[data-initials]');
        
        if (placeholder && name) {
            const initials = name
                .split(' ')
                .map(word => word.charAt(0))
                .join('')
                .toUpperCase()
                .substring(0, 2);
            
            placeholder.textContent = initials;
        }
    });
    const manageBtns = document.querySelectorAll('.btn-manage-acc');
    manageBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const userName = this.closest('.account-card-large').getAttribute('data-name');
            alert('فتح إدارة حساب: ' + userName);
        });
    });
    const toggles = document.querySelectorAll('.checkbox-wrapper .check');
    toggles.forEach(toggle => {
        toggle.addEventListener('change', function() {
            const card = this.closest('.account-card-large');
            const indicator = card.querySelector('.card-status-indicator');
            
            if (this.checked) {
                indicator.classList.add('active');
                indicator.classList.remove('inactive');
                console.log('Account enabled');
            } else {
                indicator.classList.add('inactive');
                indicator.classList.remove('active');
                console.log('Account disabled');
            }
        });
    });
});
