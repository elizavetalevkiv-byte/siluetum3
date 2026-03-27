document.addEventListener('DOMContentLoaded', () => {
    const ticketsImg = document.querySelector('.tickets-img');
    const popup = document.getElementById('popup');
    const closeBtn = document.querySelector('.popup-close');

    if (ticketsImg && popup && closeBtn) {
        ticketsImg.addEventListener('click', () => {
            popup.style.display = 'flex';
            setTimeout(() => {
                popup.classList.add('show');
            }, 10);
        });
        
        closeBtn.addEventListener('click', () => {
            popup.classList.remove('show');
            setTimeout(() => {
                popup.style.display = 'none';
            }, 300);
        });
    }
});