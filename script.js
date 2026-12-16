
console.log("Welcome to Shesha Sai's Portfolio!");

// Navigation click events
document.querySelectorAll('nav a').forEach(link => {

    link.addEventListener('click', function() {

        console.log("Navigating to " + this.textContent);

    });

});

// Project card animation
const cards = document.querySelectorAll('.project-card');

cards.forEach(card => {

    card.addEventListener('mouseenter', () => {
        card.style.transition = '0.3s ease';
    });

});
