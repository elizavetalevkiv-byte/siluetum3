document.addEventListener('DOMContentLoaded', function() {
    const cardleft = document.querySelector('.card-left');
    const flipcontainer = document.querySelector('.flip-container');
    const cardright = document.querySelector('.card-right');
    const cardsblock = document.querySelector('.cards-block');
    let started = false;
    let centerClicked = false;
    let blocked = false;
    
    function start() {
        if (started) return;
        
        if (cardleft) {
            cardleft.style.animation = 'cardleft 2s ease-in-out forwards';
            cardleft.style.animationDelay = '1s';
        }
        if (flipcontainer) {
            flipcontainer.style.animation = 'cardcenter 2s ease-in-out forwards';
            flipcontainer.style.animationDelay = '1s';
        }
        if (cardright) {
            cardright.style.animation = 'cardright 2s ease-in-out forwards';
            cardright.style.animationDelay = '1s';
        }
        started = true;
    }
    
    function blockClicks() {
        if (cardsblock) {
            cardsblock.style.pointerEvents = 'none';
            blocked = true;
            
            setTimeout(() => {
                cardsblock.style.pointerEvents = '';
                blocked = false;
            }, 3000);
        }
    }
    
 if (flipcontainer) {
        flipcontainer.addEventListener('click', function() {
            if (blocked) return; 

            if (this.classList.contains('flipped')) {
                document.querySelector('.salute1').style.display = 'block';
                document.querySelector('.salute2').style.display = 'block';
                document.querySelector('.salute3').style.display = 'block';
            }
            centerClicked = true;
            this.classList.toggle('flipped');
            start();
            blockClicks();
        });
    }
    if (cardleft) {
        cardleft.addEventListener('click', function() {
            if (blocked) return;
            if (centerClicked) {
                const wrong1 = document.querySelector('.wrong1');
                if (wrong1) wrong1.style.opacity = '1';
            }
        });
    }
    if (cardright) {
        cardright.addEventListener('click', function() {
            if (blocked) return;
            if (centerClicked) { 
                const wrong2 = document.querySelector('.wrong2');
                if (wrong2) wrong2.style.opacity = '1';
            }
        });
    }
    
});