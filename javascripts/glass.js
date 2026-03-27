document.addEventListener('DOMContentLoaded', () => {
    const glassBox = document.querySelector('.glass-box');
    const glass1 = document.querySelector('.glass-1');
    const glass2 = document.querySelector('.glass-2');
    const waterfall1 = document.querySelector('.waterfall-1');
    const waterfall2 = document.querySelector('.waterfall-2');
    
    let isAnimating = false;
    
    glassBox.addEventListener('click', () => {
        if (isAnimating) return;
        isAnimating = true;
        
        glass1.classList.remove('animate');
        glass2.classList.remove('animate');
        waterfall1.classList.remove('animate');
        waterfall2.classList.remove('animate');
        
        setTimeout(() => {
            glass1.classList.add('animate');
            glass2.classList.add('animate');
            waterfall1.classList.add('animate');
            waterfall2.classList.add('animate');
        }, 10);
        
        setTimeout(() => {
            isAnimating = false;
        }, 6000);
    });
});