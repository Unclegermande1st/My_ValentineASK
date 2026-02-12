document.addEventListener('DOMContentLoaded', () => {
    const noBtn = document.getElementById('noBtn');
    const yesBtn = document.getElementById('yesBtn');
    const celebration = document.getElementById('celebration');
    const nameSpan = document.getElementById('name');
    const typewriter = document.getElementById('typewriter');
    const canvas = document.getElementById('confettiCanvas');
    const ctx = canvas.getContext('2d');
    const petalsContainer = document.getElementById('petals');
    const notesContainer = document.getElementById('notes');
    const cursor = document.querySelector('.heart-cursor');

    // Personalization
    const urlParams = new URLSearchParams(window.location.search);
    const name = urlParams.get('name') || 'beautiful';
    nameSpan.textContent = name;

    // Heart cursor follow
    document.addEventListener('mousemove', (e) => {
        cursor.style.left = e.clientX + 'px';
        cursor.style.top = e.clientY + 'px';
    });

    // Random love notes
    const sweetNotes = [
        "You're my favorite person 💕",
        "I smile because of you",
        "Forever wouldn't be long enough",
        "My heart says your name",
        "You had me at hello"
    ];

    function spawnNote() {
        const note = document.createElement('div');
        note.className = 'note';
        note.textContent = sweetNotes[Math.floor(Math.random() * sweetNotes.length)];
        note.style.left = Math.random() * 100 + 'vw';
        note.style.animationDuration = (Math.random() * 8 + 12) + 's';
        notesContainer.appendChild(note);
        setTimeout(() => note.remove(), 18000);
    }
    setInterval(spawnNote, 3000);

    // No button chaos (gets smaller & faster each time)
    let noSize = 1;
    function dodgeButton() {
        const maxX = window.innerWidth - noBtn.offsetWidth - 60;
        const maxY = window.innerHeight - noBtn.offsetHeight - 60;
        noBtn.style.left = Math.random() * maxX + 'px';
        noBtn.style.top = Math.random() * maxY + 'px';

        noSize = Math.max(0.6, noSize - 0.08);
        noBtn.style.transform = `scale(${noSize})`;
    }

    noBtn.addEventListener('mouseover', dodgeButton);
    noBtn.addEventListener('click', dodgeButton);
    noBtn.addEventListener('touchstart', dodgeButton);

    // Yes → celebration
    yesBtn.addEventListener('click', () => {
        document.querySelector('.container').style.display = 'none';
        celebration.style.display = 'block';

        // Typewriter message
        const message = `I'm the luckiest because you chose me, ${name}... I can't wait to make so many more beautiful memories with you. 💗`;
        let i = 0;
        typewriter.textContent = '';
        const typeInterval = setInterval(() => {
            if (i < message.length) {
                typewriter.textContent += message[i];
                i++;
            } else {
                clearInterval(typeInterval);
            }
        }, 60);

        launchConfetti();
        launchPetals();
    });

    // Resize canvas
    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Confetti
    let particles = [];
    function launchConfetti() {
        for (let i = 0; i < 220; i++) {
            particles.push({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height - canvas.height,
                r: Math.random() * 8 + 3,
                d: Math.random() * 8 + 4,
                color: ['#e91e63', '#f06292', '#ff80ab', '#ff4081', '#c2185b'][Math.floor(Math.random()*5)],
                tilt: Math.random() * 10 - 5,
                tiltAngle: 0
            });
        }
        animateConfetti();
    }

    function animateConfetti() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        particles = particles.filter(p => {
            p.tiltAngle += 0.1;
            p.y += (Math.cos(p.d) * 2.5 + p.r / 2);
            p.tilt = Math.sin(p.tiltAngle) * 15;

            if (p.y > canvas.height) return false;

            ctx.beginPath();
            ctx.lineWidth = p.r;
            ctx.strokeStyle = p.color;
            ctx.moveTo(p.x + p.tilt + p.r/4, p.y);
            ctx.lineTo(p.x + p.tilt, p.y + p.tilt + p.r/2);
            ctx.stroke();
            return true;
        });

        if (particles.length > 0) requestAnimationFrame(animateConfetti);
    }

    // Falling rose petals
    function launchPetals() {
        for (let i = 0; i < 60; i++) {
            const petal = document.createElement('div');
            petal.style.position = 'absolute';
            petal.style.width = '20px';
            petal.style.height = '20px';
            petal.style.background = `hsl(${Math.random()*30 + 330}, 90%, 60%)`;
            petal.style.clipPath = 'polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%)';
            petal.style.left = Math.random() * 100 + 'vw';
            petal.style.top = '-10vh';
            petal.style.animation = `fall ${Math.random()*8 + 10}s linear forwards`;
            petal.style.opacity = Math.random() * 0.6 + 0.4;
            petalsContainer.appendChild(petal);

            setTimeout(() => petal.remove(), 15000);
        }
    }
});