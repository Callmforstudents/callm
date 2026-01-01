// Get level from URL parameter
const urlParams = new URLSearchParams(window.location.search);
const currentLevel = parseInt(urlParams.get('level')) || 1;

let currentQuestionIndex = 0;
let score = 0;
let questions = [];
let selectedAnswer = null;
let questionResults = []; // Array om per vraag bij te houden of deze goed is beantwoord
let currentShuffledAnswers = []; // Array om de geshuffelde antwoorden bij te houden

// Pool van vormgevingsgerelateerde foute antwoorden
const wrongAnswerPool = [
    "De verhouding tussen elementen",
    "De richting waarin iets beweegt",
    "Het gewicht van een object",
    "De snelheid van beweging",
    "De temperatuur van kleuren",
    "De intensiteit van licht",
    "De diepte van een ruimte",
    "De breedte van een lijn",
    "De hoogte van een element",
    "De afstand tussen objecten",
    "De hoek van een vorm",
    "De curve van een lijn",
    "De dichtheid van elementen",
    "De transparantie van materiaal",
    "De reflectie van licht",
    "De schaal van een object",
    "De proportie van elementen",
    "De symmetrie van een vorm",
    "De asymmetrie van een compositie",
    "De nadruk op een element",
    "De ondersteuning van een structuur",
    "De verbinding tussen elementen",
    "De scheiding tussen delen",
    "De overlapping van vormen",
    "De isolatie van een element",
    "De groepering van objecten",
    "De spreiding van elementen",
    "De concentratie van aandacht",
    "De verdunning van kleur",
    "De verzadiging van tinten",
    "De helderheid van een oppervlak",
    "De dofheid van materiaal",
    "De glans van een object",
    "De ruwheid van textuur",
    "De gladheid van oppervlak",
    "De hardheid van materiaal",
    "De zachtheid van vorm",
    "De scherpte van lijnen",
    "De vaagheid van randen",
    "De precisie van details",
    "De abstractie van vorm",
    "De concreetheid van object",
    "De complexiteit van structuur",
    "De eenvoud van ontwerp",
    "De dynamiek van compositie",
    "De statiek van elementen",
    "De spanning tussen delen",
    "De rust in een ontwerp",
    "De energie van beweging",
    "De stilte van ruimte",
    "De beweging van elementen",
    "De stabiliteit van compositie",
    "De flexibiliteit van vorm",
    "De rigiditeit van structuur",
    "De vloeiendheid van lijnen",
    "De hoekigheid van vormen",
    "De rondheid van objecten",
    "De vierkantheid van elementen",
    "De organische vorm",
    "De geometrische structuur",
    "De natuurlijke textuur",
    "De kunstmatige oppervlakte",
    "De warme kleurtoon",
    "De koude kleurtoon",
    "De primaire kleur",
    "De secundaire kleur",
    "De tertiaire kleur",
    "De complementaire kleur",
    "De analoge kleur",
    "De monochrome schakering",
    "De polychrome combinatie",
    "De neutrale tint",
    "De levendige kleur",
    "De gedempte toon",
    "De lichte waarde",
    "De donkere waarde",
    "De middenwaarde",
    "De gradatie van kleur",
    "De overgang tussen tinten",
    "De scheiding van kleuren",
    "De menging van pigmenten",
    "De complementariteit van kleuren",
    "De harmonie van palet",
    "De dissonantie van combinatie"
];

// Functie om willekeurige foute antwoorden te genereren
function generateWrongAnswers(correctAnswerText, count = 3) {
    // Filter pool om antwoorden te vermijden die te veel lijken op het juiste antwoord
    const filteredPool = wrongAnswerPool.filter(answer => {
        const correctLower = correctAnswerText.toLowerCase();
        const answerLower = answer.toLowerCase();
        // Vermijd antwoorden die belangrijke woorden bevatten uit het juiste antwoord
        const correctWords = correctLower.split(' ').filter(word => word.length > 4);
        return !correctWords.some(word => answerLower.includes(word));
    });
    
    // Shuffle en selecteer willekeurige antwoorden
    const shuffled = [...filteredPool].sort(() => Math.random() - 0.5);
    return shuffled.slice(0, count);
}

// Load quiz data from localStorage or use default
function loadQuizData() {
    // Try to load from localStorage first
    const savedData = localStorage.getItem('quizData');
    if (savedData) {
        try {
            const parsedData = JSON.parse(savedData);
            // Merge with default data (localStorage takes precedence)
            Object.assign(quizData, parsedData);
        } catch (error) {
            console.error('Error loading saved quiz data:', error);
        }
    }
}

// Initialize quiz
document.addEventListener('DOMContentLoaded', function() {
    // Load data from localStorage if available
    loadQuizData();
    
    if (!quizData[currentLevel] || quizData[currentLevel].length === 0) {
        alert('Niveau niet gevonden. Terugkeren naar startpagina.');
        window.location.href = 'index.html';
        return;
    }
    
    questions = quizData[currentLevel];
    questionResults = new Array(questions.length).fill(null); // Initialize results array
    updateLevelBadge();
    createQuestionProgressBar();
    loadQuestion();
});

function updateLevelBadge() {
    const levelBadge = document.getElementById('levelBadge');
    const levelNames = {
        1: 'Beginner',
        2: 'Basis',
        3: 'Gevorderd',
        4: 'Expert',
        5: 'Master'
    };
    levelBadge.textContent = `Niveau ${currentLevel} - ${levelNames[currentLevel]}`;
}

function createQuestionProgressBar() {
    const progressBar = document.querySelector('.progress-bar');
    if (!progressBar) return;
    
    // Create container for question progress items
    const questionProgressContainer = document.createElement('div');
    questionProgressContainer.id = 'questionProgressContainer';
    questionProgressContainer.className = 'question-progress-container';
    
    // Insert before the progress fill
    progressBar.insertBefore(questionProgressContainer, progressBar.firstChild);
}

// Functie om antwoorden te balanceren zodat ze ongeveer even lang zijn
function balanceAnswerLengths(answers) {
    // Maak een kopie om originele data niet te wijzigen
    const balancedAnswers = answers.map(a => ({ ...a, text: a.text.trim() }));
    
    // Bereken de lengte van elk antwoord
    const lengths = balancedAnswers.map(a => a.text.length);
    
    // Vind het langste antwoord (dit kan het correcte antwoord zijn)
    const maxLength = Math.max(...lengths);
    
    // Bepaal doel lengte: gebruik het langste antwoord als target
    // Dit zorgt ervoor dat alle antwoorden minstens zo lang zijn als het langste
    const targetLength = maxLength;
    const tolerance = Math.max(5, Math.round(targetLength * 0.1)); // 10% tolerantie, minimaal 5 karakters
    
    // Filler zinnen om korte antwoorden uit te breiden (variatie in lengte)
    const fillerPhrases = [
        " Dit is een belangrijk aspect van vormgeving.",
        " Dit speelt een cruciale rol in het ontwerpproces.",
        " Verschillende factoren spelen hierbij een belangrijke rol.",
        " Dit wordt vaak gebruikt in professionele ontwerpen.",
        " Dit is relevant voor het begrijpen van vormgeving.",
        " Dit komt veel voor in verschillende ontwerpcontexten.",
        " Context is hierbij een belangrijk overweging.",
        " Dit heeft invloed op de algehele compositie.",
        " Dit wordt regelmatig toegepast door ontwerpers.",
        " Verschillende elementen komen hierbij samen.",
        " Dit is essentieel voor een goed ontwerp.",
        " Dit draagt bij aan het geheel van het ontwerp.",
        " Meerdere aspecten zijn hierbij betrokken.",
        " Dit vormt een fundamenteel onderdeel van vormgeving.",
        " Dit is van groot belang voor de visuele communicatie.",
        " Verschillende dimensies spelen hierbij een rol.",
        " Dit wordt beschouwd als een basisprincipe.",
        " Dit heeft betrekking op de structuur van het ontwerp.",
        " Dit is gerelateerd aan de visuele hiërarchie.",
        " Dit speelt een rol in de balans van elementen."
    ];
    
    // Balanceer elk antwoord
    balancedAnswers.forEach((answer, index) => {
        const currentLength = answer.text.length;
        const difference = targetLength - currentLength;
        
        // Zorg dat originele tekst eindigt met punt
        if (!answer.text.trim().endsWith('.')) {
            answer.text = answer.text.trim() + '.';
        }
        
        // Als antwoord te kort is (meer dan tolerance korter dan target)
        if (difference > tolerance) {
            // Voeg filler tekst toe tot we dicht bij target zijn
            let addedText = "";
            const neededLength = difference - tolerance;
            
            // Voeg complete zinnen toe tot we dicht bij de doel lengte zijn
            let attempts = 0;
            const maxAttempts = 20; // Voorkom oneindige loops
            
            while (addedText.length < neededLength && attempts < maxAttempts) {
                const randomPhrase = fillerPhrases[Math.floor(Math.random() * fillerPhrases.length)];
                // Voorkom dubbele toevoeging van dezelfde zin
                if (!addedText.includes(randomPhrase.trim())) {
                    // Check of we niet te ver gaan
                    if (addedText.length + randomPhrase.length <= neededLength + 30) {
                        addedText += randomPhrase;
                    } else {
                        // Als we bijna bij de doel lengte zijn, stop
                        break;
                    }
                }
                attempts++;
            }
            
            // Als we nog steeds te kort zijn, voeg een kortere zin toe
            if (addedText.length < neededLength - 20) {
                const shortPhrases = [
                    " Dit is belangrijk.",
                    " Dit wordt veel gebruikt.",
                    " Dit is relevant.",
                    " Dit komt vaak voor.",
                    " Dit heeft invloed."
                ];
                const shortPhrase = shortPhrases[Math.floor(Math.random() * shortPhrases.length)];
                if (!addedText.includes(shortPhrase.trim())) {
                    addedText += shortPhrase;
                }
            }
            
            answer.text = answer.text + addedText;
        }
        
        // Zorg dat alle antwoorden eindigen met een punt
        if (!answer.text.trim().endsWith('.')) {
            answer.text = answer.text.trim() + '.';
        }
    });
    
    // Tweede pass: controleer of alle antwoorden nu ongeveer even lang zijn
    // Als er nog grote verschillen zijn, voeg extra tekst toe aan de kortste
    const finalLengths = balancedAnswers.map(a => a.text.length);
    const minLength = Math.min(...finalLengths);
    const maxFinalLength = Math.max(...finalLengths);
    
    // Als het verschil nog steeds te groot is (> 20 karakters), voeg tekst toe aan korte antwoorden
    if (maxFinalLength - minLength > 20) {
        balancedAnswers.forEach(answer => {
            if (answer.text.length < maxFinalLength - 15) {
                const extraNeeded = maxFinalLength - answer.text.length - 10;
                if (extraNeeded > 5) {
                    const extraPhrase = fillerPhrases[Math.floor(Math.random() * fillerPhrases.length)];
                    if (!answer.text.includes(extraPhrase.trim())) {
                        answer.text = answer.text + extraPhrase;
                    }
                }
            }
        });
    }
    
    return balancedAnswers;
}

function loadQuestion() {
    if (currentQuestionIndex >= questions.length) {
        showResults();
        return;
    }
    
    const question = questions[currentQuestionIndex];
    const questionText = document.getElementById('questionText');
    const answersContainer = document.getElementById('answersContainer');
    const questionCounter = document.getElementById('questionCounter');
    const progressBar = document.getElementById('progressBar');
    const feedback = document.getElementById('feedback');
    
    // Reset
    feedback.textContent = '';
    feedback.className = 'feedback';
    selectedAnswer = null;
    
    // Update question
    questionText.textContent = question.question;
    questionCounter.textContent = `Vraag ${currentQuestionIndex + 1}/${questions.length}`;
    progressBar.style.width = `${((currentQuestionIndex + 1) / questions.length) * 100}%`;
    
    // Update question progress bar
    updateQuestionProgressBar();
    
    // Clear and add answers
    answersContainer.innerHTML = '';
    
    // Balanceer antwoorden voor alle niveaus
    let answersToUse = [...question.answers];
    
    // For Master level (5), balance all answers to be approximately equal length
    if (currentLevel === 5) {
        // Maak een kopie van de antwoorden met originele correct flags
        const answersWithFlags = question.answers.map((a, index) => ({
            text: a.text.trim(),
            correct: a.correct,
            originalIndex: index
        }));
        
        // Vind het langste antwoord om als target te gebruiken
        const lengths = answersWithFlags.map(a => a.text.length);
        const maxLength = Math.max(...lengths);
        const targetLength = maxLength; // Gebruik het langste als target
        
        // Filler phrases voor uitbreiding
        const fillerPhrases = [
            " Dit is een belangrijk aspect van vormgeving.",
            " Dit speelt een cruciale rol in het ontwerpproces.",
            " Verschillende factoren spelen hierbij een belangrijke rol.",
            " Dit wordt vaak gebruikt in professionele ontwerpen.",
            " Dit is relevant voor het begrijpen van vormgeving.",
            " Dit vormt een fundamenteel onderdeel van het ontwerp.",
            " Meerdere aspecten zijn hierbij betrokken.",
            " Dit draagt bij aan de algehele compositie.",
            " Context is hierbij een belangrijke overweging.",
            " Dit heeft invloed op de visuele communicatie."
        ];
        
        // Balanceer elk antwoord naar ongeveer dezelfde lengte
        answersWithFlags.forEach(answer => {
            const currentLength = answer.text.length;
            const difference = targetLength - currentLength;
            
            // Zorg dat tekst eindigt met punt
            if (!answer.text.endsWith('.')) {
                answer.text = answer.text + '.';
            }
            
            // Als antwoord te kort is, voeg tekst toe tot we dicht bij target zijn
            if (difference > 5) {
                let addedText = "";
                const neededLength = difference - 5; // Laat 5 karakters marge
                let attempts = 0;
                const maxAttempts = 20;
                
                while (addedText.length < neededLength && attempts < maxAttempts) {
                    const randomPhrase = fillerPhrases[Math.floor(Math.random() * fillerPhrases.length)];
                    // Voorkom dubbele toevoeging
                    if (!addedText.includes(randomPhrase.trim())) {
                        // Check of we niet te ver gaan
                        if (addedText.length + randomPhrase.length <= neededLength + 30) {
                            addedText += randomPhrase;
                        } else {
                            break;
                        }
                    }
                    attempts++;
                }
                
                answer.text = answer.text + addedText;
            }
        });
        
        // Tweede pass: controleer en balanceer opnieuw als nodig
        const newLengths = answersWithFlags.map(a => a.text.length);
        const newMax = Math.max(...newLengths);
        const newMin = Math.min(...newLengths);
        
        // Als verschil nog steeds te groot is (> 15 karakters), voeg meer tekst toe aan korte antwoorden
        if (newMax - newMin > 15) {
            answersWithFlags.forEach(answer => {
                if (answer.text.length < newMax - 10) {
                    const stillNeeded = newMax - answer.text.length - 5;
                    if (stillNeeded > 5) {
                        const shortPhrases = [
                            " Dit is belangrijk voor vormgeving.",
                            " Dit wordt veel gebruikt in ontwerp.",
                            " Dit is relevant voor professionals.",
                            " Dit speelt een rol in het proces."
                        ];
                        const shortPhrase = shortPhrases[Math.floor(Math.random() * shortPhrases.length)];
                        if (!answer.text.includes(shortPhrase.trim())) {
                            answer.text = answer.text + shortPhrase;
                        }
                    }
                }
            });
        }
        
        // Derde pass: final balance check
        const finalLengths = answersWithFlags.map(a => a.text.length);
        const finalMax = Math.max(...finalLengths);
        const finalMin = Math.min(...finalLengths);
        
        // Als verschil nog steeds > 10, voeg korte zinnen toe aan kortste antwoorden
        if (finalMax - finalMin > 10) {
            answersWithFlags.forEach(answer => {
                if (answer.text.length < finalMax - 5) {
                    const extraNeeded = finalMax - answer.text.length;
                    if (extraNeeded > 3) {
                        const microPhrases = [
                            " Dit is belangrijk.",
                            " Dit wordt gebruikt.",
                            " Dit is relevant.",
                            " Dit speelt een rol."
                        ];
                        const microPhrase = microPhrases[Math.floor(Math.random() * microPhrases.length)];
                        if (!answer.text.includes(microPhrase.trim())) {
                            answer.text = answer.text + microPhrase;
                        }
                    }
                }
            });
        }
        
        answersToUse = answersWithFlags;
    } else {
        // Voor andere niveaus: balanceer alle antwoorden zodat ze ongeveer even lang zijn
        answersToUse = balanceAnswerLengths(question.answers);
    }
    
    // Shuffle pattern: 324123432 (repeats every 9 questions)
    const shufflePattern = [3, 2, 4, 1, 2, 3, 4, 3, 2];
    const patternIndex = currentQuestionIndex % shufflePattern.length;
    const correctPosition = shufflePattern[patternIndex] - 1; // Convert to 0-based index
    
    // Find correct answer
    const correctAnswer = answersToUse.find(answer => answer.correct);
    
    // Voor niet-Master niveaus: gebruik de gebalanceerde antwoorden in plaats van random wrong answers
    let shuffledAnswers;
    if (currentLevel === 5) {
        // Master level gebruikt random wrong answers, maar balanceer ze eerst
        const randomWrongAnswersRaw = generateWrongAnswers(correctAnswer.text, 3);
        
        // Vind de lengte van het correcte antwoord
        const correctLength = correctAnswer.text.length;
        const targetLength = correctLength;
        const tolerance = 10; // Maximaal 10 karakters verschil
        
        // Filler phrases voor uitbreiding
        const fillerPhrases = [
            " Dit is een belangrijk aspect van vormgeving.",
            " Dit speelt een cruciale rol in het ontwerpproces.",
            " Verschillende factoren spelen hierbij een belangrijke rol.",
            " Dit wordt vaak gebruikt in professionele ontwerpen.",
            " Dit is relevant voor het begrijpen van vormgeving.",
            " Dit vormt een fundamenteel onderdeel van het ontwerp.",
            " Meerdere aspecten zijn hierbij betrokken.",
            " Dit draagt bij aan de algehele compositie.",
            " Context is hierbij een belangrijke overweging.",
            " Dit heeft invloed op de visuele communicatie."
        ];
        
        // Balanceer de random wrong answers
        const randomWrongAnswers = randomWrongAnswersRaw.map(text => {
            let balancedText = text.trim();
            
            // Zorg dat tekst eindigt met punt
            if (!balancedText.endsWith('.')) {
                balancedText = balancedText + '.';
            }
            
            const currentLength = balancedText.length;
            const difference = targetLength - currentLength;
            
            // Als antwoord te kort is, voeg tekst toe
            if (difference > tolerance) {
                let addedText = "";
                const neededLength = difference - tolerance;
                let attempts = 0;
                const maxAttempts = 20;
                
                while (addedText.length < neededLength && attempts < maxAttempts) {
                    const randomPhrase = fillerPhrases[Math.floor(Math.random() * fillerPhrases.length)];
                    if (!addedText.includes(randomPhrase.trim())) {
                        if (addedText.length + randomPhrase.length <= neededLength + 30) {
                            addedText += randomPhrase;
                        } else {
                            break;
                        }
                    }
                    attempts++;
                }
                
                balancedText = balancedText + addedText;
            }
            
            return {
                text: balancedText,
                correct: false
            };
        });
        
        // Final check: zorg dat alle wrong answers ongeveer even lang zijn als correct answer
        const wrongLengths = randomWrongAnswers.map(a => a.text.length);
        const wrongMax = Math.max(...wrongLengths);
        const wrongMin = Math.min(...wrongLengths);
        
        // Als verschil tussen wrong answers te groot is, balanceer opnieuw
        if (wrongMax - wrongMin > 15) {
            randomWrongAnswers.forEach(answer => {
                if (answer.text.length < wrongMax - 10) {
                    const stillNeeded = wrongMax - answer.text.length - 5;
                    if (stillNeeded > 5) {
                        const shortPhrases = [
                            " Dit is belangrijk voor vormgeving.",
                            " Dit wordt veel gebruikt in ontwerp.",
                            " Dit is relevant voor professionals.",
                            " Dit speelt een rol in het proces."
                        ];
                        const shortPhrase = shortPhrases[Math.floor(Math.random() * shortPhrases.length)];
                        if (!answer.text.includes(shortPhrase.trim())) {
                            answer.text = answer.text + shortPhrase;
                        }
                    }
                }
            });
        }
        
        // Zorg dat alle wrong answers ongeveer even lang zijn als correct answer (binnen 10 karakters)
        const finalCorrectLength = correctAnswer.text.length;
        randomWrongAnswers.forEach(answer => {
            const currentLength = answer.text.length;
            const diff = finalCorrectLength - currentLength;
            
            if (diff > 10) {
                // Voeg tekst toe om dichter bij correct answer lengte te komen
                const microPhrases = [
                    " Dit is belangrijk.",
                    " Dit wordt gebruikt.",
                    " Dit is relevant.",
                    " Dit speelt een rol.",
                    " Dit heeft invloed."
                ];
                const microPhrase = microPhrases[Math.floor(Math.random() * microPhrases.length)];
                if (!answer.text.includes(microPhrase.trim())) {
                    answer.text = answer.text + microPhrase;
                }
            } else if (diff < -10) {
                // Als wrong answer te lang is, kunnen we het niet korter maken zonder betekenis te verliezen
                // Maar we kunnen proberen het correcte antwoord iets langer te maken
                // Echter, dit zou oneerlijk zijn, dus we laten het zoals het is
            }
        });
        
        // Create shuffled answers array with correct answer at specified position
        shuffledAnswers = new Array(question.answers.length);
        shuffledAnswers[correctPosition] = correctAnswer;
        
        // Fill remaining positions with balanced random wrong answers
        let wrongAnswerIndex = 0;
        for (let i = 0; i < shuffledAnswers.length; i++) {
            if (i !== correctPosition) {
                shuffledAnswers[i] = randomWrongAnswers[wrongAnswerIndex % randomWrongAnswers.length];
                wrongAnswerIndex++;
            }
        }
    } else {
        // Voor andere niveaus: gebruik de gebalanceerde antwoorden en shuffle ze
        shuffledAnswers = [...answersToUse];
        // Shuffle alle antwoorden behalve de correcte op de juiste positie
        const wrongAnswers = shuffledAnswers.filter(a => !a.correct);
        const shuffledWrong = wrongAnswers.sort(() => Math.random() - 0.5);
        
        // Plaats correct antwoord op de juiste positie
        shuffledAnswers = new Array(answersToUse.length);
        shuffledAnswers[correctPosition] = correctAnswer;
        
        // Vul de rest met de verkeerde antwoorden
        let wrongIndex = 0;
        for (let i = 0; i < shuffledAnswers.length; i++) {
            if (i !== correctPosition) {
                shuffledAnswers[i] = shuffledWrong[wrongIndex];
                wrongIndex++;
            }
        }
    }
    
    // Store shuffled answers for this question
    currentShuffledAnswers = shuffledAnswers;
    
    // Display shuffled answers
    shuffledAnswers.forEach((answer, index) => {
        const answerButton = document.createElement('button');
        answerButton.className = 'answer-button';
        answerButton.textContent = answer.text;
        answerButton.addEventListener('click', () => selectAnswer(answer, answerButton));
        answersContainer.appendChild(answerButton);
    });
    
    // Show question container, hide results
    document.getElementById('questionContainer').classList.remove('hidden');
    document.getElementById('quizResults').classList.add('hidden');
}

function selectAnswer(answer, buttonElement) {
    if (selectedAnswer !== null) return; // Prevent multiple selections
    
    selectedAnswer = answer;
    
    // Disable all buttons
    const allButtons = document.querySelectorAll('.answer-button');
    allButtons.forEach(btn => {
        btn.disabled = true;
        btn.classList.add('disabled');
    });
    
    // Show feedback
    const feedback = document.getElementById('feedback');
    if (answer.correct) {
        score++;
        questionResults[currentQuestionIndex] = true; // Mark as correct
        buttonElement.classList.add('correct');
        feedback.textContent = '✓ Goed gedaan!';
        feedback.className = 'feedback feedback-correct';
        
        // Show confetti GIF
        showConfetti();
    } else {
        questionResults[currentQuestionIndex] = false; // Mark as incorrect
        buttonElement.classList.add('incorrect');
        feedback.textContent = '✗ Helaas, dat is niet correct.';
        feedback.className = 'feedback feedback-incorrect';
        
        // Show correct answer
        allButtons.forEach(btn => {
            const answerIndex = Array.from(allButtons).indexOf(btn);
            if (currentShuffledAnswers[answerIndex].correct) {
                btn.classList.add('correct');
            }
        });
    }
    
    // Update question progress bar after answer
    updateQuestionProgressBar();
    
    // Show next button after delay
    setTimeout(() => {
        const nextButton = document.createElement('button');
        nextButton.className = 'btn-primary next-button';
        nextButton.textContent = currentQuestionIndex + 1 < questions.length ? 'Volgende vraag →' : 'Bekijk resultaten →';
        nextButton.addEventListener('click', () => {
            currentQuestionIndex++;
            loadQuestion();
        });
        feedback.appendChild(nextButton);
    }, 1500);
}

function showResults() {
    const questionContainer = document.getElementById('questionContainer');
    const quizResults = document.getElementById('quizResults');
    const finalScore = document.getElementById('finalScore');
    const totalQuestions = document.getElementById('totalQuestions');
    const scorePercentage = document.getElementById('scorePercentage');
    const scoreFeedback = document.getElementById('scoreFeedback');
    const pluimMessage = document.getElementById('pluimMessage');
    const progressBarContainer = document.querySelector('.progress-bar');
    
    questionContainer.classList.add('hidden');
    quizResults.classList.remove('hidden');
    
    // Ensure progress bar container is visible
    if (progressBarContainer) {
        progressBarContainer.style.display = 'block';
    }
    
    finalScore.textContent = score;
    totalQuestions.textContent = questions.length;
    
    const percentage = Math.round((score / questions.length) * 100);
    scorePercentage.textContent = `${percentage}%`;
    
    // Set feedback text based on score
    if (scoreFeedback) {
        if (score < 4) {
            scoreFeedback.textContent = 'Mooi geprobeerd. Je bent hier nog in ontwikkeling. Maar blijf vooral oefenen.';
        } else if (score >= 4 && score < 7) {
            scoreFeedback.textContent = 'Je bent aardig op weg. Het is nog niet helemaal perfect maar het is veelbelovend. Blijf oefenen.';
        } else if (score >= 7 && score <= 10) {
            scoreFeedback.textContent = 'Dit lijkt erop. Heel goed bezig. Jij bent aardig op weg om de woorden van vormgeving te begrijpen.';
        }
    }
    
    // Show pluim if score > 8
    if (score > 8 && pluimMessage) {
        pluimMessage.classList.remove('hidden');
    } else if (pluimMessage) {
        pluimMessage.classList.add('hidden');
    }
    
    // Update progress bar to 100%
    document.getElementById('progressBar').style.width = '100%';
    
    // Set currentQuestionIndex to questions.length so all questions show as answered
    const previousIndex = currentQuestionIndex;
    currentQuestionIndex = questions.length;
    
    // Final update of question progress bar - this will show all questions with their results
    updateQuestionProgressBar();
    
    // Restore currentQuestionIndex (though it's not needed anymore)
    currentQuestionIndex = previousIndex;
}

function restartQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    questionResults = [];
    loadQuestion();
}

function updateQuestionProgressBar() {
    const questionProgressContainer = document.getElementById('questionProgressContainer');
    if (!questionProgressContainer) return;
    
    // Clear existing progress items
    questionProgressContainer.innerHTML = '';
    
    // Check if we're on results page (all questions answered)
    const isResultsPage = currentQuestionIndex >= questions.length;
    
    // Create a progress item for each question
    for (let i = 0; i < questions.length; i++) {
        const progressItem = document.createElement('div');
        progressItem.className = 'question-progress-item';
        
        // On results page, show all questions with their results
        if (isResultsPage) {
            if (questionResults[i] === true) {
                progressItem.classList.add('correct');
                progressItem.textContent = '✓';
            } else if (questionResults[i] === false) {
                progressItem.classList.add('incorrect');
                progressItem.textContent = '✗';
            } else {
                // Fallback if result is null (shouldn't happen, but just in case)
                progressItem.classList.add('pending');
                progressItem.textContent = (i + 1).toString();
            }
        } else if (i < currentQuestionIndex) {
            // Question already answered
            if (questionResults[i] === true) {
                progressItem.classList.add('correct');
                progressItem.textContent = '✓';
            } else if (questionResults[i] === false) {
                progressItem.classList.add('incorrect');
                progressItem.textContent = '✗';
            } else {
                // Fallback if result is null
                progressItem.classList.add('pending');
                progressItem.textContent = (i + 1).toString();
            }
        } else if (i === currentQuestionIndex) {
            // Current question
            progressItem.classList.add('current');
            progressItem.textContent = (i + 1).toString();
        } else {
            // Future question
            progressItem.classList.add('pending');
            progressItem.textContent = (i + 1).toString();
        }
        
        questionProgressContainer.appendChild(progressItem);
    }
    
    // Ensure progress container is visible
    if (questionProgressContainer.parentElement) {
        questionProgressContainer.parentElement.style.display = 'block';
        questionProgressContainer.style.display = 'flex';
    }
}

function showConfetti() {
    // Remove existing confetti if any
    const existingConfetti = document.getElementById('confettiGif');
    if (existingConfetti) {
        existingConfetti.remove();
    }
    
    // Create confetti container
    const confettiContainer = document.createElement('div');
    confettiContainer.id = 'confettiGif';
    confettiContainer.className = 'confetti-container';
    
    // Create img element for confetti GIF
    const confettiImg = document.createElement('img');
    confettiImg.src = 'images/confettibomb/confetti-gif.gif';
    confettiImg.alt = 'Confetti';
    confettiImg.className = 'confetti-image';
    
    confettiContainer.appendChild(confettiImg);
    
    // Add to body
    document.body.appendChild(confettiContainer);
    
    // Remove confetti after animation (adjust time based on GIF duration)
    setTimeout(() => {
        confettiContainer.style.opacity = '0';
        confettiContainer.style.transition = 'opacity 0.5s ease-out';
        setTimeout(() => {
            if (confettiContainer.parentElement) {
                confettiContainer.remove();
            }
        }, 500);
    }, 2000); // Show for 2 seconds, then fade out
}
