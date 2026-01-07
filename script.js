document.addEventListener('DOMContentLoaded', () => {
    const heartsContainer = document.getElementById('hearts-bg');

    // Create floating hearts background
    function createHeart() {
        const heart = document.createElement('div');
        heart.classList.add('heart-bg');
        const hearts = ['❤️', '💖', '💕', '💗', '💓'];
        heart.innerHTML = hearts[Math.floor(Math.random() * hearts.length)];
        heart.style.left = Math.random() * 100 + 'vw';
        heart.style.fontSize = Math.random() * 20 + 10 + 'px'; // Random size
        heart.style.animationDuration = Math.random() * 5 + 5 + 's'; // Random speed

        heartsContainer.appendChild(heart);

        setTimeout(() => {
            heart.remove();
        }, 10000);
    }

    // Start creating hearts
    setInterval(createHeart, 500);

    const btn = document.getElementById('celebrateBtn');
    const note = document.getElementById('loveNote');

    btn.addEventListener('click', () => {
        // Simple impact confetti
        confetti({
            particleCount: 100,
            spread: 70,
            origin: { y: 0.6 },
            colors: ['#ff4b6e', '#ff8fa3', '#ffffff']
        });

        // Fire more continuous confetti
        const duration = 3000;
        const animationEnd = Date.now() + duration;
        const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

        const random = (min, max) => Math.random() * (max - min) + min;

        const interval = setInterval(function () {
            const timeLeft = animationEnd - Date.now();

            if (timeLeft <= 0) {
                return clearInterval(interval);
            }

            const particleCount = 50 * (timeLeft / duration);
            // distinct origin
            confetti(Object.assign({}, defaults, { particleCount, origin: { x: random(0.1, 0.3), y: Math.random() - 0.2 } }));
            confetti(Object.assign({}, defaults, { particleCount, origin: { x: random(0.7, 0.9), y: Math.random() - 0.2 } }));
        }, 250);

        // Reveal the message
        note.classList.remove('hidden');
        setTimeout(() => {
            note.classList.add('visible');
        }, 100);

        btn.innerHTML = "Je t'aimerai pour toujours! ❤️<br><span class='arabic-text'>سأحبك إلى الأبد</span>";

        // Try to play music
        const audio = document.getElementById('bgMusic');
        audio.play().catch(e => console.log("Audio play failed (user interaction needed or file missing):", e));

        // Reveal Future and Generator Sections
        const future = document.getElementById('future');
        const generator = document.getElementById('love-generator');

        // Staggered reveal
        setTimeout(() => {
            future.classList.remove('hidden');
            setTimeout(() => future.classList.add('visible'), 50);
        }, 500);

        setTimeout(() => {
            generator.classList.remove('hidden');
            setTimeout(() => generator.classList.add('visible'), 50);
        }, 1000);
    });

    // Love Generator Logic
    const reasons = [
        "Ton sourire illumine mes jours les plus sombres. <br> <span class='arabic-text-small'>ابتسامتك تضيء أيامي المظلمة.</span>",
        "Tu me fais rire comme personne d'autre. <br> <span class='arabic-text-small'>أنتِ الوحيدة التي تضحكينني من قلبي.</span>",
        "Ta gentillesse m'inspire à être meilleur. <br> <span class='arabic-text-small'>طيبة قلبك تلهمني لأكون أفضل.</span>",
        "La façon dont tu me regardes me rend invincible. <br> <span class='arabic-text-small'>نظراتك تجعلني أشعر بأنني لا أقهر.</span>",
        "Tu es ma meilleure amie et mon âme sœur. <br> <span class='arabic-text-small'>أنتِ صديقتي المفضلة وتوأم روحي.</span>",
        "Tes câlins sont mon endroit préféré. <br> <span class='arabic-text-small'>حضنك هو مكاني المفضل.</span>",
        "Tu me comprends sans mots. <br> <span class='arabic-text-small'>تفهمينني دون كلام.</span>",
        "Chaque jour avec toi est une nouvelle aventure. <br> <span class='arabic-text-small'>كل يوم معك هو مغامرة جديدة.</span>",
        "Tu soutiens mes rêves comme s'ils étaient les tiens. <br> <span class='arabic-text-small'>تدعمين أحلامي وكأنها أحلامك.</span>",
        "Je t'aime simplement parce que tu es toi. <br> <span class='arabic-text-small'>أحبك ببساطة لأنكِ أنتِ.</span>"
    ];

    const generateBtn = document.getElementById('generateLoveBtn');
    const reasonText = document.getElementById('loveReason');

    if (generateBtn) {
        generateBtn.addEventListener('click', () => {
            // Animate out
            reasonText.style.opacity = 0;

            setTimeout(() => {
                // Random reason
                const randomReason = reasons[Math.floor(Math.random() * reasons.length)];
                reasonText.innerHTML = randomReason;
                // Animate in
                reasonText.style.opacity = 1;

                // Mini confetti for each click
                confetti({
                    particleCount: 30,
                    spread: 50,
                    origin: { y: 0.8 },
                    colors: ['#ff4b6e']
                });
            }, 300);
        });
    }
});
