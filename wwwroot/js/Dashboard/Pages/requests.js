document.addEventListener('DOMContentLoaded', function () {
    const acceptButtons = document.querySelectorAll('.accept-request-btn');

    acceptButtons.forEach(button => {
        button.addEventListener('click', function () {
            if (!this.classList.contains('accepted')) {
                // Change text and appearance
                this.textContent = 'تم القبول';
                this.classList.add('accepted');
                this.disabled = true;

                // Optional: Add a success notification or log
                console.log('Request accepted');
            }
        });
    });
});
