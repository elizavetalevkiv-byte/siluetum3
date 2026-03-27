document.addEventListener('DOMContentLoaded', function() {
    const eye1 = document.querySelector('.eye1');
    const eye1Container = document.querySelector('.eye1_container');
    const eye2 = document.querySelector('.eye2');
    const eye2Container = document.querySelector('.eye2_container');
    const eye3 = document.querySelector('.eye3');
    const eye3Container = document.querySelector('.eye3_container');
    const eye4 = document.querySelector('.eye4');
    const eye4Container = document.querySelector('.eye4_container');
    const eyesPhone = document.querySelector('.eyes-phone.phone');

    function moveEye(eye, container, mouseX, mouseY) {
        const containerRect = container.getBoundingClientRect();
        const containerCenterX = containerRect.left + containerRect.width / 2;
        const containerCenterY = containerRect.top + containerRect.height / 2;
    
        const maxMoveX = containerRect.width / 2;
        const maxMoveY = containerRect.height / 2;
        
        const angle = Math.atan2(mouseY - containerCenterY, mouseX - containerCenterX);
        
        const distance = Math.sqrt(
            Math.pow(mouseX - containerCenterX, 2) + 
            Math.pow(mouseY - containerCenterY, 2)
        );
        
        const limitedDistance = Math.min(distance, Math.min(maxMoveX, maxMoveY));
        
        const moveX = Math.cos(angle) * limitedDistance;
        const moveY = Math.sin(angle) * limitedDistance;
        
        eye.style.transform = `translate(${moveX}px, ${moveY}px)`;
    }

    function moveEyeByProgress(eye, container, progress) {
        const containerRect = container.getBoundingClientRect();
        const maxMoveX = containerRect.width / 2;
        const maxMoveY = containerRect.height / 2;
        const moveY = progress * maxMoveY;
        const moveX = 0;
        
        eye.style.transform = `translate(${moveX}px, ${moveY}px)`;
    }

    function updateEyesByScroll() {
        if (!eyesPhone || !eye3 || !eye4) return;
        
        const phoneRect = eyesPhone.getBoundingClientRect();
        const viewportHeight = window.innerHeight;
    
        const phoneCenterY = phoneRect.top + phoneRect.height / 2;
        const screenCenterY = viewportHeight / 2;
        const deltaY = phoneCenterY - screenCenterY;
        const maxDelta = Math.max(viewportHeight / 2, phoneRect.height);
        let progress = -deltaY / maxDelta; 

        progress = Math.min(1, Math.max(-1, progress));
        
        moveEyeByProgress(eye3, eye3Container, progress);
        moveEyeByProgress(eye4, eye4Container, progress);
    }

    function onMouseMove(event) {
        const mouseX = event.clientX;
        const mouseY = event.clientY;

        if (eye1 && eye1Container) moveEye(eye1, eye1Container, mouseX, mouseY);
        if (eye2 && eye2Container) moveEye(eye2, eye2Container, mouseX, mouseY);
    }
    
    document.addEventListener('mousemove', onMouseMove);
    
    document.addEventListener('mouseleave', function() {
        if (eye1) eye1.style.transform = 'translate(0px, 0px)';
        if (eye2) eye2.style.transform = 'translate(0px, 0px)';
    });
    
    if (eye3 && eye4 && eyesPhone) {
        window.addEventListener('scroll', updateEyesByScroll);
        window.addEventListener('resize', updateEyesByScroll);
        updateEyesByScroll();
    }
});