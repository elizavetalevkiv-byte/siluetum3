document.addEventListener('DOMContentLoaded', () => {
    const images = {
        '.name': ['img/name.svg', 'img/name3.svg', 'img/name2.svg'],
        '.group': ['img/group.svg', 'img/group2.svg', 'img/group3.svg'],
        '.name-phone': ['img/name-phone.svg', 'img/name-phone3.svg', 'img/name-phone2.svg'],
        '.group-phone': ['img/group-phone.svg', 'img/group-phone2.svg', 'img/group-phone3.svg']
    };

    let step = 0;

    setInterval(() => {
        step = (step + 1) % 3;
        for (const [selector, sources] of Object.entries(images)) {
            const img = document.querySelector(selector);
            if (img) {
                img.classList.add('fade-out');
                setTimeout(() => {
                    img.src = sources[step];
                    img.classList.remove('fade-out');
                }, 200);
            }
        }
    }, 1500);
});