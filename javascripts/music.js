document.addEventListener('DOMContentLoaded', function() {
    const sphere = document.querySelector('.sphere');
    const playButton = document.querySelector('.button-play');
    const leftButton = document.querySelector('.button-left');
    const rightButton = document.querySelector('.button-right');
    const starsBox = document.querySelector('.stars-box');
    
    let isPlaying = false;
    let current = 0;
    
    const tracks = [
        'audio/song1.mp3',
        'audio/song2.mp3',
        'audio/song3.mp3'
    ];
    
    const audio = new Audio();
    audio.volume = 0.2;
    audio.src = tracks[current];
    
    function updateButton() {
        if (isPlaying) {
            playButton.src = 'img/button-pause.svg';
        } else {
            playButton.src = 'img/button-play.svg';
        }
    }
    
    function Rotation() {
        if (isPlaying) {
            sphere.classList.remove('rotating');
            starsBox.style.opacity = '0';
            audio.pause();
            isPlaying = false;
        } else {
            sphere.classList.add('rotating');
            starsBox.style.opacity = '1';
            audio.play();
            isPlaying = true;
        }
        updateButton();
    }
    
    function nextTrack() {
        current = (current + 1) % tracks.length;
        audio.src = tracks[current];
        if (isPlaying) audio.play();
    }
    
    function prevTrack() {
        current = (current - 1 + tracks.length) % tracks.length;
        audio.src = tracks[current];
        if (isPlaying) audio.play();
    }
    
    playButton.addEventListener('click', Rotation);
    leftButton.addEventListener('click', prevTrack);
    rightButton.addEventListener('click', nextTrack);
    
    audio.addEventListener('ended', () => nextTrack());
    updateButton();
});