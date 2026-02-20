// Stage 2: Neural Link Test - Debugging Corrupted Code
class NeuralLinkTest {
    constructor() {
        this.currentProblem = 0;
        this.problems = this.generateProblems();
        this.gameInstance = null;
        this.selectedLanguage = 'javascript'; // Default language
        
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
        
        // Load first problem
        this.loadProblem();
        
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
        
        // Create neural-specific elements
        this.createNeuralElements();
    }

    createNeuralElements() {
        const neuralContainer = document.getElementById('neuralElements');
        if (!neuralContainer) return;
        
        // Create neural sparks
        for (let i = 0; i < 12; i++) {
            setTimeout(() => {
                this.createNeuralSpark();
            }, i * 500);
        }
        
        setInterval(() => {
            this.createNeuralSpark();
        }, 1500);
    }

    createNeuralSpark() {
        const neuralContainer = document.getElementById('neuralElements');
        if (!neuralContainer) return;
        
        const spark = document.createElement('div');
        spark.className = 'neural-spark';
        spark.style.left = Math.random() * 100 + '%';
        spark.style.top = Math.random() * 100 + '%';
        spark.style.animationDelay = Math.random() * 2 + 's';
        
        neuralContainer.appendChild(spark);
        
        setTimeout(() => {
            if (spark.parentNode) {
                spark.parentNode.removeChild(spark);
            }
        }, 6000);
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

    generateProblems() {
        return [
            {
                title: 'Corrupted Function - Sum Calculator',
                description: 'This function should calculate the sum of numbers from 1 to n, but it has logical errors.',
                language: 'javascript',
                buggyCode: `function calculateSum(n) {
    let sum = 1;  
    for (let i = 1; i < n; i++) {  
        sum += i;
    }
    return sum;
}`,
                correctCode: `function calculateSum(n) {
    let sum = 0;
    for (let i = 1; i <= n; i++) {
        sum += i;
    }
    return sum;
}`,
                testCases: [
                    { input: 5, expected: 15 },
                    { input: 3, expected: 6 },
                    { input: 1, expected: 1 }
                ],
                hints: [
                    'porata simham paduthuna sokamm',
                    'damuntey call chey ra 7842671226',
                    'connect avvaka pothey vediki chey-960198656'
                ]
            },
            {
                title: 'Array Processing Bug',
                description: 'This function should find the maximum value in an array, but it fails on certain inputs.',
                language: 'javascript',
                buggyCode: `function findMax(arr) {
    if (arr.length === 0) return null;
    
    let max = 0;  
    for (let i = 1; i < arr.length; i++) {
        if (arr[i] > max) {
            max = arr[i];
        }
    }
    return max;
}`,
                correctCode: `function findMax(arr) {
    if (arr.length === 0) return null;
    
    let max = arr[0];
    for (let i = 1; i < arr.length; i++) {
        if (arr[i] > max) {
            max = arr[i];
        }
    }
    return max;
}`,
                testCases: [
                    { input: [3, 7, 2, 9, 1], expected: 9 },
                    { input: [-5, -2, -8, -1], expected: -1 },
                    { input: [42], expected: 42 }
                ],
                hints: [
                    'chustey sasthavuu',
                    'go to helll',
                    'chusi radham ani try chestey ne medha oottey'
                ]
            },
            {
                title: 'String Reversal Logic Error',
                description: 'This function should reverse a string, but it has an off-by-one error.',
                language: 'javascript',
                buggyCode: `function reverseString(str) {
    let reversed = '';
    for (let i = str.length; i >= 0; i--) {  
        reversed += str[i];
    }
    return reversed;
}`,
                correctCode: `function reverseString(str) {
    let reversed = '';
    for (let i = str.length - 1; i >= 0; i--) {
        reversed += str[i];
    }
    return reversed;
}`,
                testCases: [
                    { input: 'hello', expected: 'olleh' },
                    { input: 'Pandora', expected: 'arodnaP' },
                    { input: 'a', expected: 'a' }
                ],
                hints: [
                    'PRAY GOD',
                    'HOD ki cheputha ra rey',
                    'vere vadi danilo chusthey poThavuu'
                ]
            }
        ];
    }

    loadProblem() {
        if (this.currentProblem >= this.problems.length) {
            this.completeStage();
            return;
        }

        const problem = this.problems[this.currentProblem];
        const container = document.getElementById('problemContainer');
        
        // Update progress
        document.getElementById('problemProgress').textContent = 
            `Problem ${this.currentProblem + 1} of ${this.problems.length}`;

        // Build problem HTML
        const problemHTML = `
            <div class="problem">
                <h3>${problem.title}</h3>
                <div class="problem-description">${problem.description}</div>
                
                <div class="code-section">
                    <h4>🐛 Buggy Code:</h4>
                    <div class="code-display">
                        <div class="line-numbers">
                            ${problem.buggyCode.split('\n').map((_, i) => i + 1).join('\n')}
                        </div>
                        <div class="code-content">
                            <pre><code>${this.escapeHtml(problem.buggyCode)}</code></pre>
                        </div>
                    </div>
                </div>

                <div class="hints-section">
                    <h4>💡 Hints:</h4>
                    <ul>
                        ${problem.hints.map(hint => `<li>${hint}</li>`).join('')}
                    </ul>
                </div>

                <div class="solution-section">
                    <h4>🔧 Your Fix:</h4>
                    <textarea class="code-input" id="codeInput" placeholder="Paste your corrected code here...">${problem.buggyCode}</textarea>
                    <button class="submit-answer" id="submitCode">Test Solution</button>
                </div>

                <div class="test-results" id="testResults" style="display: none;"></div>
                <div class="feedback" id="feedback" style="display: none;"></div>
            </div>
        `;

        container.innerHTML = problemHTML;

        // Bind events
        this.bindProblemEvents();
    }

    bindProblemEvents() {
        const submitBtn = document.getElementById('submitCode');
        const codeInput = document.getElementById('codeInput');

        submitBtn.addEventListener('click', () => {
            this.testSolution();
        });

        // Allow Ctrl+Enter to submit
        codeInput.addEventListener('keydown', (e) => {
            if (e.ctrlKey && e.key === 'Enter') {
                this.testSolution();
            }
        });
    }

    testSolution() {
        const problem = this.problems[this.currentProblem];
        const codeInput = document.getElementById('codeInput');
        const testResults = document.getElementById('testResults');
        const feedback = document.getElementById('feedback');
        const submitBtn = document.getElementById('submitCode');

        const userCode = codeInput.value.trim();
        
        if (!userCode) {
            this.showFeedback('Please enter your solution code.', false);
            return;
        }

        // Test the user's code
        const results = this.runTests(userCode, problem.testCases);
        
        // Display test results
        this.displayTestResults(results);
        
        // Check if all tests passed
        const allPassed = results.every(result => result.passed);
        
        if (allPassed) {
            this.showFeedback('🎉 All tests passed! Neural link synchronized.', true);
            
            // Auto-advance after delay
            setTimeout(() => {
                this.currentProblem++;
                this.loadProblem();
            }, 2000);
        } else {
            this.showFeedback('❌ Some tests failed. Check your logic and try again.', false);
            this.gameInstance.applyPenalty();
        }
    }

    runTests(userCode, testCases) {
        const results = [];
        
        try {
            // Create a safe evaluation environment
            const func = new Function('return ' + userCode)();
            
            for (const testCase of testCases) {
                try {
                    const result = func(testCase.input);
                    const passed = result === testCase.expected;
                    
                    results.push({
                        input: testCase.input,
                        expected: testCase.expected,
                        actual: result,
                        passed: passed
                    });
                } catch (error) {
                    results.push({
                        input: testCase.input,
                        expected: testCase.expected,
                        actual: `Error: ${error.message}`,
                        passed: false
                    });
                }
            }
        } catch (error) {
            // Code compilation error
            for (const testCase of testCases) {
                results.push({
                    input: testCase.input,
                    expected: testCase.expected,
                    actual: `Compilation Error: ${error.message}`,
                    passed: false
                });
            }
        }
        
        return results;
    }

    displayTestResults(results) {
        const testResults = document.getElementById('testResults');
        
        let html = '<h4>🧪 Test Results:</h4>';
        
        results.forEach((result, index) => {
            const statusClass = result.passed ? 'passed' : 'failed';
            const statusIcon = result.passed ? '✅' : '❌';
            
            html += `
                <div class="test-case ${statusClass}">
                    ${statusIcon} Test ${index + 1}: Input: ${JSON.stringify(result.input)} 
                    | Expected: ${JSON.stringify(result.expected)} 
                    | Got: ${JSON.stringify(result.actual)}
                </div>
            `;
        });
        
        testResults.innerHTML = html;
        testResults.style.display = 'block';
    }

    showFeedback(message, isSuccess) {
        const feedback = document.getElementById('feedback');
        feedback.innerHTML = message;
        feedback.className = `feedback ${isSuccess ? 'correct' : 'incorrect'}`;
        feedback.style.display = 'block';
    }

    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    completeStage() {
        // Hide problem container
        document.getElementById('problemContainer').style.display = 'none';
        
        // Show completion
        document.getElementById('stageCompletion').style.display = 'block';
        
        // Mark stage as completed
        this.gameInstance.completeStage(2);
    }
}

// Global function for next stage
function proceedToNextStage() {
    if (window.pandoraGame) {
        window.pandoraGame.enterStage(3);
    } else {
        window.location.href = 'stage3.html';
    }
}

// Initialize stage when page loads
document.addEventListener('DOMContentLoaded', () => {
    window.neuralLinkTest = new NeuralLinkTest();
});