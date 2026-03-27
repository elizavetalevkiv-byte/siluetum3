document.addEventListener('DOMContentLoaded', () => {
    const box = document.querySelector('.randomizer-box');
    const masks = document.querySelectorAll('.mask1, .mask2, .mask3, .mask4');
    const dresses = document.querySelectorAll('.dress1, .dress2, .dress3, .dress4');
    const all = document.querySelectorAll('.masquerade');
    const randomizerDesktop = document.querySelector('.randomizer.desktop');
    const randomizerTablet = document.querySelector('.randomizer-tablet');
    
    let isAnimating = false;
    let imagesReplaced = false;

    box.addEventListener('click', () => {
        if (isAnimating) return;
        isAnimating = true;
        if (!imagesReplaced) {
            if (randomizerDesktop) {
                randomizerDesktop.src = 'img/randomizer_spinned.svg';
            }
            if (randomizerTablet) {
                randomizerTablet.src = 'img/randomizer-tablet_spinned.svg';
            }
            imagesReplaced = true;
        }
        
        all.forEach(item => item.classList.remove('active', 'dropped', 'animating'));
        
        const finalMask = masks[Math.floor(Math.random() * masks.length)];
        const finalDress = dresses[Math.floor(Math.random() * dresses.length)];
        
        let spins = 0;
        const totalSpins = 6;
        let previousMask = -1;
        let previousDress = -1;
        
        const interval = setInterval(() => {
            if (spins < totalSpins - 1) {
                let randomMaskIndex;
                do {
                    randomMaskIndex = Math.floor(Math.random() * masks.length);
                } while (randomMaskIndex === previousMask && masks.length > 1);
                previousMask = randomMaskIndex;
                
                masks.forEach(m => m.classList.remove('animating'));
                masks[randomMaskIndex].classList.add('animating');
                let randomDress;
                do {
                    randomDress = Math.floor(Math.random() * dresses.length);
                } while (randomDress === previousDress && dresses.length > 1);
                previousDress = randomDress;
                
                dresses.forEach(d => d.classList.remove('animating'));
                dresses[randomDress].classList.add('animating');
            }
            
            spins = spins + 1;
            
            if (spins >= totalSpins) {
                clearInterval(interval);
                all.forEach(item => item.classList.remove('animating'));
                finalMask.classList.add('active', 'dropped');
                finalDress.classList.add('active', 'dropped');
                setTimeout(() => {
                    finalMask.classList.remove('dropped');
                    finalDress.classList.remove('dropped');
                    isAnimating = false;
                }, 400);
            }
        }, 500);
    });
});