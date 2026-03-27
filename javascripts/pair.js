document.addEventListener('DOMContentLoaded', function() {
    const cards = Array.from(document.querySelectorAll('.hidden-card'));
    let flippedcard = false;
    let lock = false;
    let first, second;
    let matched = 0;

    function flipcard() {
        if (lock) return;
        if (this === first) return;
        if (this.classList.contains('found')) return;

        this.classList.add('flipped');

        if (!flippedcard) {
            flippedcard = true;
            first = this;
        } else {
            second= this;
            check();
        }
    }

    function check() {
        let isMatch = first.dataset.pair === second.dataset.pair;

        if (isMatch) {
            disableCards();
        } else {
            unflipcards();
        }
    }

    function disableCards() {
        first.classList.add('found');
        second.classList.add('found');
        matched++;
        reset();
    }

    function unflipcards() {
        lock = true;

        setTimeout(() => {
            first.classList.remove('flipped');
            second.classList.remove('flipped');
            reset();
        }, 800);
    }

    function reset() {
        flippedcard = false;
        lock = false;
        first = null;
        second = null;
    }

    cards.forEach(card => {
        card.addEventListener('click', flipcard);
    });
});