/* --- JAVASCRIPT LOGIC --- */

// 1. Parallax Mouse Effect (Interactive)
document.addEventListener('mousemove', (e) => {
    const cards = document.querySelectorAll('.floating-card');
    
    cards.forEach(card => {
        const speed = card.getAttribute('data-speed');
        
        // Calculate distance from mouse
        const x = (window.innerWidth - e.pageX * speed) / 100;
        const y = (window.innerHeight - e.pageY * speed) / 100;

        // Move the card slightly opposite to mouse
        card.style.transform = `translateX(${x}px) translateY(${y}px)`;
    });
});

// 2. Scroll Reveal Animation
const observerOptions = {
    threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('show');
        }
    });
}, observerOptions);

const featureBoxes = document.querySelectorAll('.feature-box');
featureBoxes.forEach(box => observer.observe(box));

// 3. Button Click Alert
document.getElementById('exploreBtn').addEventListener('click', () => {
    alert('This is pure JavaScript interaction!');
});