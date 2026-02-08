document.addEventListener('DOMContentLoaded', () => {
    const giftBoxContainer = document.getElementById('giftBoxContainer');
    const giftBox = document.getElementById('giftBox');
    const content = document.getElementById('content');
    const typingText = document.getElementById('typingText');
    const chocolateRainContainer = document.getElementById('chocolateRain');
    const resetBtn = document.getElementById('resetBtn');
    const body = document.body;

    // Message to be typed
    const message = "Wishing you a day as sweet and delightful as chocolate! Happy Chocolate Day Beb! 💖";

    let isOpened = false;
    let rainInterval;

    // Parallax Effect
    document.addEventListener('mousemove', (e) => {
        if (!isOpened) { // Only apply when box is main focus
            const x = (window.innerWidth - e.pageX * 2) / 100;
            const y = (window.innerHeight - e.pageY * 2) / 100;

            giftBoxContainer.style.transform = `translateX(${x}px) translateY(${y}px)`;
        }
    });

    // Open Gift Box
    giftBoxContainer.addEventListener('click', () => {
        if (!isOpened) {
            openGift();
        }
    });

    function openGift() {
        isOpened = true;

        // Explode Confetti
        createConfetti();

        // Animate Box
        giftBox.classList.add('open');

        // Hide Box after animation and show content
        setTimeout(() => {
            giftBoxContainer.style.display = 'none';
            content.classList.remove('hidden');
            content.classList.add('visible');
            startTyping();
            startChocolateRain();
        }, 800);
    }

    // Typing Effect
    function startTyping() {
        let i = 0;
        typingText.innerHTML = '';
        const typingInterval = setInterval(() => {
            if (i < message.length) {
                typingText.innerHTML += message.charAt(i);
                i++;
            } else {
                clearInterval(typingInterval);
            }
        }, 40); // Slightly faster typing
    }

    // Enhanced Chocolate Rain
    function createChocolate() {
        const chocolateEmojis = ['🍫', '🍬', '🍩', '🍪', '🧁'];
        const choco = document.createElement('div');
        choco.classList.add('choco');
        choco.innerText = chocolateEmojis[Math.floor(Math.random() * chocolateEmojis.length)];

        choco.style.left = Math.random() * 100 + 'vw';
        choco.style.animationDuration = Math.random() * 3 + 2 + 's'; // 2-5s
        choco.style.fontSize = Math.random() * 1.5 + 1.5 + 'rem'; // Random size

        chocolateRainContainer.appendChild(choco);

        // Remove after animation
        setTimeout(() => {
            choco.remove();
        }, 5000);
    }

    function startChocolateRain() {
        rainInterval = setInterval(createChocolate, 200); // More frequent rain
    }

    // Confetti Explosion
    function createConfetti() {
        const colors = ['#f44336', '#e91e63', '#9c27b0', '#673ab7', '#3f51b5', '#2196f3', '#03a9f4', '#00bcd4', '#009688', '#4caf50', '#8bc34a', '#cddc39', '#ffeb3b', '#ffc107', '#ff9800', '#ff5722', '#795548'];

        for (let i = 0; i < 100; i++) {
            const confetti = document.createElement('div');
            confetti.classList.add('confetti');

            // Random properties
            const bg = colors[Math.floor(Math.random() * colors.length)];
            const x = Math.random() * 100 + 'vw';
            const delay = Math.random() * 2 + 's';
            const duration = Math.random() * 3 + 2 + 's';

            confetti.style.backgroundColor = bg;
            confetti.style.left = x;
            confetti.style.top = '-10px';
            confetti.style.animationDuration = duration;
            // confetti.style.animationDelay = delay; // we want an explosion, so immediate start is better, maybe slight variance

            // Random fall logic override for explosion effect
            // Actually, for a box burst, we might want them to start from center. 
            // But falling from top is safer for "rain" style confetti. 
            // Let's stick to falling confetti for now as per CSS keyframe.

            document.body.appendChild(confetti);

            setTimeout(() => {
                confetti.remove();
            }, 5000);
        }
    }

    // Reset Functionality
    resetBtn.addEventListener('click', resetGift);

    function resetGift() {
        isOpened = false;
        clearInterval(rainInterval);

        // Clear chocolates & confetti
        chocolateRainContainer.innerHTML = '';
        const confettis = document.querySelectorAll('.confetti');
        confettis.forEach(c => c.remove());

        // Hide content
        content.classList.remove('visible');
        content.classList.add('hidden');

        // Reset and Show Box
        giftBox.classList.remove('open');

        // Small delay to allow fade out
        setTimeout(() => {
            giftBoxContainer.style.display = 'block';
            giftBoxContainer.style.transform = 'translate(0,0)'; // Reset parallax
            content.style.display = 'none'; // Ensure it's gone

            // Reset content display style for next fade in
            setTimeout(() => {
                content.style.display = '';
            }, 50);
        }, 500);
    }
});
