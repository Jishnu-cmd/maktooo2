// Stage 1: Forest of Voices - Logic & Pattern Recognition
class ForestOfVoices {
    constructor() {
        this.currentQuestion = 0;
        this.questions = this.generateQuestions();
        this.selectedAnswer = null;
        this.gameInstance = null;
        
        this.init();
    }

    init() {
        // Initialize or get existing game instance
        if (window.pandoraGame && window.pandoraGame.gameStarted) {
            this.gameInstance = window.pandoraGame;
            // Ensure timer continues running
            if (!this.gameInstance.timerInterval && this.gameInstance.currentOxygen > 0) {
                this.gameInstance.startOxygenTimer();
            }
        } else {
            this.gameInstance = new PandoraGame();
            window.pandoraGame = this.gameInstance;
        }
        
        // Update oxygen display for this stage
        this.gameInstance.updateOxygenDisplay();
        
        // Load first question
        this.loadQuestion();
        
        // Create spores
        this.createSpores();
    }

    createSpores() {
        const sporesContainer = document.getElementById('spores');
        if (!sporesContainer) return;
        
        // Create floating spores
        for (let i = 0; i < 15; i++) {
            setTimeout(() => {
                this.createSpore();
            }, i * 300);
        }
        
        // Continue creating spores
        setInterval(() => {
            this.createSpore();
        }, 2000);
        
        // Create forest-specific elements
        this.createForestElements();
    }

    createForestElements() {
        const forestContainer = document.getElementById('forestElements');
        if (!forestContainer) return;
        
        // Create floating leaves
        for (let i = 0; i < 8; i++) {
            setTimeout(() => {
                this.createForestLeaf();
            }, i * 1500);
        }
        
        setInterval(() => {
            this.createForestLeaf();
        }, 3000);
    }

    createForestLeaf() {
        const forestContainer = document.getElementById('forestElements');
        if (!forestContainer) return;
        
        const leaf = document.createElement('div');
        leaf.className = 'forest-leaves';
        leaf.style.left = Math.random() * 100 + '%';
        leaf.style.animationDelay = Math.random() * 2 + 's';
        leaf.style.animationDuration = (10 + Math.random() * 4) + 's';
        
        forestContainer.appendChild(leaf);
        
        setTimeout(() => {
            if (leaf.parentNode) {
                leaf.parentNode.removeChild(leaf);
            }
        }, 14000);
    }

    createSpore() {
        const sporesContainer = document.getElementById('spores');
        if (!sporesContainer) return;
        
        const spore = document.createElement('div');
        spore.className = 'spore';
        spore.style.left = Math.random() * 100 + '%';
        spore.style.animationDelay = Math.random() * 2 + 's';
        spore.style.animationDuration = (6 + Math.random() * 4) + 's';
        
        sporesContainer.appendChild(spore);
        
        // Remove spore after animation
        setTimeout(() => {
            if (spore.parentNode) {
                spore.parentNode.removeChild(spore);
            }
        }, 10000);
    }

    generateQuestions() {
        return [
            {
                type: 'number_pattern',
                question: 'Eywa’s energy expands in a square growth pattern. Find the next term:',
                pattern: '1, 4, 9, 16, 25, 36, ?',
                options: ['42', '48', '49', '56'],
                correct: 2,
                
            },
            {
                type: 'symbol_sequence',
                question: 'The bioluminescent symbols pulse in this pattern. Complete the sequence:',
                pattern: '◆ ◇ ◆◆ ◇◇ ◆◆◆ ?',
                options: ['◇◇◇', '◆◇◆', '◇◆◇', '◆◆◇'],
                correct: 0,
                
            },
            {
                type: 'logical_deduction',
                question: 'There are 3 caves. Only one contains ikran. Scout A says cave 1. Scout B says cave 2. Scout C says cave 3. Only one scout is correct. Which cave has the ikran?',
                pattern: null,
                options: ['Cave 1', 'Cave 2', 'Cave 3', 'Cannot be determined'],
                correct: 3,
                
            },
            {
                type: 'symbol_sequence',
                question: 'Mystic glyphs rotate through the cycle. What comes next?',
                pattern: '○□△ ○□△ ○□ ?',
                options: ['△', '□', '○', '○△'],
                correct: 0,
                
            },
            {
                type: 'symbol_sequence',
                question: 'Bioluminescent spores blink in pairs. Complete the sequence:',
                pattern: '✧✧ ✦✦ ✧✧ ✦✦ ?',
                options: ['✧✧', '✦✦', '✧✦', '✦✧'],
                correct: 0,
                
            }
        ];
    }

    loadQuestion() {
        if (this.currentQuestion >= this.questions.length) {
            this.completeStage();
            return;
        }

        const question = this.questions[this.currentQuestion];
        const container = document.getElementById('questionContainer');
        
        // Update progress
        document.getElementById('questionProgress').textContent = 
            `Question ${this.currentQuestion + 1} of ${this.questions.length}`;

        // Build question HTML
        let questionHTML = `
            <div class="question">
                <h3>Question ${this.currentQuestion + 1}</h3>
                <div class="question-text">${question.question}</div>
        `;

        if (question.pattern) {
            questionHTML += `<div class="pattern-display">${question.pattern}</div>`;
        }

        questionHTML += `
                <div class="options">
        `;

        question.options.forEach((option, index) => {
            questionHTML += `
                <div class="option" data-index="${index}">
                    ${option}
                </div>
            `;
        });

        questionHTML += `
                </div>
                <button class="submit-answer" id="submitAnswer" disabled>Submit Answer</button>
                <div class="feedback" id="feedback" style="display: none;"></div>
            </div>
        `;

        container.innerHTML = questionHTML;

        // Bind events
        this.bindQuestionEvents();
    }

    bindQuestionEvents() {
        const options = document.querySelectorAll('.option');
        const submitBtn = document.getElementById('submitAnswer');

        options.forEach(option => {
            option.addEventListener('click', (e) => {
                // Remove previous selection
                options.forEach(opt => opt.classList.remove('selected'));
                
                // Select current option
                e.target.classList.add('selected');
                this.selectedAnswer = parseInt(e.target.dataset.index);
                
                // Enable submit button
                submitBtn.disabled = false;
            });
        });

        submitBtn.addEventListener('click', () => {
            this.submitAnswer();
        });
    }

    submitAnswer() {
        const question = this.questions[this.currentQuestion];
        const feedback = document.getElementById('feedback');
        const options = document.querySelectorAll('.option');
        const submitBtn = document.getElementById('submitAnswer');

        // Disable further interaction
        submitBtn.disabled = true;
        options.forEach(opt => opt.style.pointerEvents = 'none');

        // Check answer
        const isCorrect = this.selectedAnswer === question.correct;

        // Visual feedback
        options[question.correct].classList.add('correct');
        if (!isCorrect) {
            options[this.selectedAnswer].classList.add('incorrect');
            // Apply oxygen penalty
            this.gameInstance.applyPenalty();
        }

        // Show feedback
        feedback.style.display = 'block';
        feedback.className = `feedback ${isCorrect ? 'correct' : 'incorrect'}`;
        feedback.innerHTML = `
            <div>${isCorrect ? '✅ Correct!' : '❌ Incorrect'}</div>
            <div style="margin-top: 10px; font-size: 0.9rem;">${question.explanation}</div>
        `;

        // Auto-advance after delay
        setTimeout(() => {
            this.currentQuestion++;
            this.selectedAnswer = null;
            this.loadQuestion();
        }, 3000);
    }

    completeStage() {
        // Hide question container
        document.getElementById('questionContainer').style.display = 'none';
        
        // Show completion
        document.getElementById('stageCompletion').style.display = 'block';
        
        // Mark stage as completed
        this.gameInstance.completeStage(1);
    }
}

// Global function for next stage
function proceedToNextStage() {
    if (window.pandoraGame) {
        window.pandoraGame.enterStage(2);
    } else {
        window.location.href = 'stage2.html';
    }
}

// Initialize stage when page loads
document.addEventListener('DOMContentLoaded', () => {
    window.forestOfVoices = new ForestOfVoices();
});