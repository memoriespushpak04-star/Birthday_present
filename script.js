document.addEventListener('DOMContentLoaded', function() {

    // --- Live Age Counter ---
    const birthDate = new Date('2004-08-26T00:00:00');
    const countdownElement = document.getElementById('countdown');

    function updateAge() {
        const now = new Date();

        let years = now.getFullYear() - birthDate.getFullYear();
        let months = now.getMonth() - birthDate.getMonth();
        let days = now.getDate() - birthDate.getDate();
        let hours = now.getHours() - birthDate.getHours();
        let minutes = now.getMinutes() - birthDate.getMinutes();
        let seconds = now.getSeconds() - birthDate.getSeconds();

        if (seconds < 0) { seconds += 60; minutes--; }
        if (minutes < 0) { minutes += 60; hours--; }
        if (hours < 0) { hours += 24; days--; }
        if (days < 0) {
            const prevMonth = new Date(now.getFullYear(), now.getMonth(), 0);
            days += prevMonth.getDate();
            months--;
        }
        if (months < 0) { months += 12; years--; }

        countdownElement.innerHTML = `${years}y ${months}m ${days}d <br> ${hours}h ${minutes}m ${seconds}s`;
    }
    setInterval(updateAge, 1000);
    updateAge();

    // --- Initialize AOS (Animate on Scroll) ---
    AOS.init({
        duration: 800,
        once: true,
    });

    // --- Initialize LightGallery ---
    lightGallery(document.getElementById('lightgallery'), {
        speed: 500,
        download: false
    });

    const quizQuestions = [
        {
            question: 'Hum kahan mile the?',
            options: ['Instagram', 'Facebook', 'School', 'WhatsApp'],
            answer: 'Instagram'
        },
        {
            question: 'Aap mere liye kyaa ho?',
            options: ['Cardio doctor', 'Babygirl', 'Baby...', 'My ____ friend'],
            answer: 'All of the above'
        },
        {
            question: 'Is she attractive?',
            options: ['Yes', 'No', 'Naah-no way...'],
            answer: 'Yes, she is damn attractive'
        },
        {
            question: 'Kiss or cuddle?',
            options: ['Kiss', 'Cuddle'],
            answer: 'Why not both'
        },
        {
            question: 'Do u like me or this gift?',
            options: ['Naah...', 'Hn thoda bhot...', 'Dekh ke btaungi', 'U r good...'],
            answer: 'Hasee toh phasee... haha'
        }
    ];

    const quizCount = document.getElementById('quiz-count');
    const quizDots = document.getElementById('quiz-dots');
    const quizQuestion = document.getElementById('quiz-question');
    const quizOptions = document.getElementById('quiz-options');
    const quizReveal = document.getElementById('quiz-reveal');
    const quizAnswer = document.getElementById('quiz-answer');
    const quizNext = document.getElementById('quiz-next');
    const quizRestart = document.getElementById('quiz-restart');
    let quizIndex = 0;

    function renderQuiz() {
        const currentQuestion = quizQuestions[quizIndex];
        quizCount.textContent = `Question ${quizIndex + 1} of ${quizQuestions.length}`;
        quizQuestion.textContent = currentQuestion.question;
        quizOptions.innerHTML = '';
        quizReveal.classList.add('hidden');
        quizNext.classList.add('hidden');
        quizRestart.classList.add('hidden');

        quizDots.innerHTML = quizQuestions.map((_, index) => (
            `<span class="quiz-dot ${index <= quizIndex ? 'active' : ''}"></span>`
        )).join('');

        currentQuestion.options.forEach(optionText => {
            const button = document.createElement('button');
            button.className = 'quiz-option';
            button.textContent = optionText;
            button.addEventListener('click', () => revealAnswer(button));
            quizOptions.appendChild(button);
        });
    }

    function revealAnswer(selectedButton) {
        quizOptions.querySelectorAll('.quiz-option').forEach(button => {
            button.disabled = true;
            button.classList.remove('selected');
        });
        selectedButton.classList.add('selected');
        quizAnswer.textContent = quizQuestions[quizIndex].answer;
        quizReveal.classList.remove('hidden');

        if (quizIndex === quizQuestions.length - 1) {
            quizRestart.classList.remove('hidden');
        } else {
            quizNext.classList.remove('hidden');
        }
    }

    if (quizCount && quizDots && quizQuestion && quizOptions && quizReveal && quizAnswer && quizNext && quizRestart) {
        quizNext.addEventListener('click', () => {
            quizIndex += 1;
            renderQuiz();
        });

        quizRestart.addEventListener('click', () => {
            quizIndex = 0;
            renderQuiz();
        });

        renderQuiz();
    }


    // --- Sakura Petal Animation ---
    const canvas = document.getElementById('sakura-canvas');
    if (canvas) {
        const ctx = canvas.getContext('2d');
        let petals = [];
        const numPetals = 50;

        function resizeCanvas() {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        }
        window.addEventListener('resize', resizeCanvas);
        resizeCanvas();

        function Petal() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height * 2 - canvas.height;
            this.w = 25 + Math.random() * 15;
            this.h = 20 + Math.random() * 10;
            this.opacity = this.w / 40;
            this.flip = Math.random();
            this.xSpeed = 1.5 + Math.random() * 2;
            this.ySpeed = 1 + Math.random() * 1;
            this.flipSpeed = Math.random() * 0.03;
        }

        Petal.prototype.draw = function() {
            if (this.y > canvas.height || this.x > canvas.width) {
                this.x = -this.w;
                this.y = Math.random() * canvas.height * 2 - canvas.height;
                this.xSpeed = 1.5 + Math.random() * 2;
                this.ySpeed = 1 + Math.random() * 1;
                this.flip = Math.random();
            }
            ctx.globalAlpha = this.opacity;
            ctx.beginPath();
            ctx.moveTo(this.x, this.y);
            ctx.bezierCurveTo(this.x + this.w / 2, this.y - this.h / 2, this.x + this.w, this.y, this.x + this.w / 2, this.y + this.h / 2);
            ctx.bezierCurveTo(this.x, this.y + this.h, this.x - this.w / 2, this.y, this.x, this.y);
            ctx.closePath();
            ctx.fillStyle = '#FFB7C5';
            ctx.fill();
        }

        Petal.prototype.update = function() {
            this.x += this.xSpeed;
            this.y += this.ySpeed;
            this.flip += this.flipSpeed;
            this.draw();
        }

        function createPetals() {
            petals = [];
            for (let i = 0; i < numPetals; i++) {
                petals.push(new Petal());
            }
        }

        function animate() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            petals.forEach(petal => {
                petal.update();
            });
            requestAnimationFrame(animate);
        }

        createPetals();
        animate();
    }
});

