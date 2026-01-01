// Add click handlers for the buttons
document.addEventListener('DOMContentLoaded', function() {
    const buttons = document.querySelectorAll('.level-button');
    
    buttons.forEach(button => {
        button.addEventListener('click', function() {
            const level = this.getAttribute('data-level');
            const text = this.querySelector('.button-text').textContent;
            
            // Visual feedback
            this.style.transform = 'scale(0.98)';
            setTimeout(() => {
                this.style.transform = '';
            }, 150);
            
            // Redirect to quiz page with level parameter
            window.location.href = `quiz.html?level=${level}`;
        });
    });
});

