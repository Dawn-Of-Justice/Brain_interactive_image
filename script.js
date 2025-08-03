document.addEventListener('DOMContentLoaded', () => {
    const listItems = document.querySelectorAll('.controls li');
    
    // Store original colors for each interactive part
    const originalColors = {
        cerebrum: '#f0e1df',
        cerebellum: '#f0e1df',
        thalamus: '#e0cbbd',
        hypothalamus: '#e0cbbd', // Same as thalamus since they share the same SVG element
        brainstem: '#f1eed4',
        midbrain: '#f1eed4', // Same as brainstem since they share the same SVG element
        pons: '#f1eed4', // Same as brainstem since they share the same SVG element
        medulla: '#f1eed4' // Same as brainstem since they share the same SVG element
    };

    const highlightColor = '#ffcc00'; // Color to light up the parts
    const secondaryHighlight = '#ff6b6b'; // Color for animations and effects
    
    // Fun facts and additional educational content
    const funFacts = {
        cerebrum: [
            "🧠 Your cerebrum contains about 16 billion neurons!",
            "⚡ Information travels through your cerebrum at speeds up to 268 mph!",
            "🎨 The left side controls language, while the right side controls creativity!"
        ],
        cerebellum: [
            "🤸 Your cerebellum helps you ride a bike without thinking about it!",
            "⚖️ It's only 10% of your brain's weight but contains 50% of all neurons!",
            "🎯 It can detect movements as small as 0.1 degrees!"
        ],
        thalamus: [
            "📡 Your thalamus processes 98% of all sensory information!",
            "😴 It helps control your sleep-wake cycle!",
            "🚪 Think of it as the 'gateway' to consciousness!"
        ],
        hypothalamus: [
            "🌡️ It's your body's thermostat, keeping you at 98.6°F!",
            "🍕 It controls your hunger - that's why you feel hungry!",
            "💧 It makes you feel thirsty when you need water!"
        ],
        midbrain: [
            "👁️ It controls your pupil size automatically!",
            "🎯 It helps you track moving objects with your eyes!",
            "⚡ It processes visual and auditory reflexes in milliseconds!"
        ],
        pons: [
            "😴 It controls REM sleep - when you dream the most!",
            "😊 It helps control your facial expressions!",
            "🫁 It regulates your breathing pattern!"
        ],
        medulla: [
            "❤️ It keeps your heart beating even when you sleep!",
            "🫁 It controls breathing - about 20,000 breaths per day!",
            "🤧 It's responsible for sneezing and coughing reflexes!"
        ]
    };

    // Brain part descriptions with custom connection points
    const descriptions = {
        cerebrum: {
            title: 'Cerebrum',
            description: 'The largest part of the brain. The outer part where the grey matter is seen is called the cortex and the inner part where white matter is seen is called medulla. Plays an important role in problem solving, planning and voluntary movements. Centre of memory, intelligence, thinking and imagination.rovides various sensory experiences.',
            connectionPoint: { x: 0.15, y: 0.4 } // relative position (0-1) within the element bounds
        },
        cerebellum: {
            title: 'Cerebellum',
            description: 'The second largest part of the brain. Seen behind and below the Cerebrum. Helps to maintain equilibrium of the body by coordinating muscular activities.',
            connectionPoint: { x: 0.8, y: 0.5 } // relative position (0-1) within the element bounds
        },
        thalamus: {
            title: 'Thalamus',
            description: 'Seen in the inner part of the brain. Acts as the relay station of messages to and from the cerebrum. Pain killersact on this part of the brain.',
            connectionPoint: { x: 0.4, y: 0.2 } // relative position (0-1) within the element bounds
        },
        hypothalamus: {
            title: 'Hypothalamus',
            description: 'Helps in maintaining homeostasis by regulating body temperature, hunger, thirst and emotions.',
            connectionPoint: { x: 0.39, y: 0.25 } // relative position (0-1) within the element bounds
        },
        midbrain: {
            title: 'Midbrain (Mesencephalon)',
            description: 'Initial assessment of messages regarding vision and hearing. This part has a role in the movement of eyes and eye brows.',
            connectionPoint: { x: 0.2, y: 0.08 } // relative position (0-1) within the element bounds
        },
        pons: {
            title: 'Pons',
            description: 'Coordinates the muscular activities of the eye and the face. Regulates the rate of ventilation.',
            connectionPoint: { x: 0.3, y: 0.2 } // relative position (0-1) within the element bounds
        },
        medulla: {
            title: 'Medulla Oblongata',
            description: 'Controls involuntary activities like heartbeat, ventilation, vomiting, cough, sneezing etc.',
            connectionPoint: { x: 0.6, y: 0.4 } // relative position (0-1) within the element bounds
        }
    };

    // Get all interactive paths
    const interactivePaths = document.querySelectorAll('#cerebrum, #cerebellum, #thalamus, #brainstem');

    // Since hypothalamus shares the same SVG element as thalamus, we need to handle it separately
    // The thalamus SVG element will represent both thalamus and hypothalamus

    // Create description box element
    const descriptionBox = document.createElement('div');
    descriptionBox.className = 'description-box';
    document.body.appendChild(descriptionBox);

    // Create connecting line element
    const connectingLine = document.createElement('div');
    connectingLine.className = 'connecting-line';
    document.body.appendChild(connectingLine);

    // Create connection point indicator
    const connectionDot = document.createElement('div');
    connectionDot.className = 'connection-dot';
    document.body.appendChild(connectionDot);

    // Create fun fact display
    const funFactBox = document.createElement('div');
    funFactBox.className = 'fun-fact-box';
    funFactBox.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        width: 300px;
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        color: white;
        padding: 15px;
        border-radius: 10px;
        box-shadow: 0 4px 15px rgba(0,0,0,0.2);
        transform: translateX(100%);
        transition: transform 0.3s ease;
        z-index: 1001;
        font-family: Arial, sans-serif;
    `;
    document.body.appendChild(funFactBox);

    // Add brain quiz functionality
    let currentQuizScore = 0;
    let questionsAsked = 0;
    let partsExplored = new Set();
    let achievements = [];

    // Achievement system
    const achievementList = [
        { id: 'first_click', name: 'Brain Explorer', description: 'Clicked your first brain part!', icon: '🧠' },
        { id: 'all_parts', name: 'Anatomy Master', description: 'Explored all brain parts!', icon: '🏆' },
        { id: 'quiz_master', name: 'Quiz Champion', description: 'Scored 5/5 in quizzes!', icon: '🎯' },
        { id: 'fun_facts', name: 'Fact Collector', description: 'Viewed 10 fun facts!', icon: '🎓' }
    ];

    let funFactsViewed = 0;

    function checkAchievements(partId) {
        partsExplored.add(partId);
        
        // First click achievement
        if (partsExplored.size === 1 && !achievements.includes('first_click')) {
            unlockAchievement('first_click');
        }
        
        // All parts explored
        if (partsExplored.size >= 7 && !achievements.includes('all_parts')) {
            unlockAchievement('all_parts');
        }
        
        // Quiz master
        if (currentQuizScore >= 5 && !achievements.includes('quiz_master')) {
            unlockAchievement('quiz_master');
        }
        
        // Fun facts collector
        if (funFactsViewed >= 10 && !achievements.includes('fun_facts')) {
            unlockAchievement('fun_facts');
        }
    }

    function unlockAchievement(achievementId) {
        achievements.push(achievementId);
        const achievement = achievementList.find(a => a.id === achievementId);
        if (achievement) {
            showAchievementNotification(achievement);
        }
    }

    function showAchievementNotification(achievement) {
        const notification = document.createElement('div');
        notification.style.cssText = `
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            background: linear-gradient(135deg, #ffd700, #ffed4e);
            color: #333;
            padding: 20px;
            border-radius: 15px;
            box-shadow: 0 8px 25px rgba(0,0,0,0.3);
            text-align: center;
            z-index: 2000;
            animation: achievementPop 3s ease-out forwards;
            min-width: 250px;
        `;
        
        notification.innerHTML = `
            <div style="font-size: 2em; margin-bottom: 10px;">${achievement.icon}</div>
            <h3 style="margin: 0 0 5px 0; color: #333;">Achievement Unlocked!</h3>
            <strong>${achievement.name}</strong>
            <p style="margin: 5px 0 0 0; font-size: 0.9em;">${achievement.description}</p>
        `;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.remove();
        }, 3000);
    }

    function hideDescriptionBox() {
        descriptionBox.classList.remove('active');
        connectingLine.classList.remove('active');
        connectionDot.classList.remove('active');
        
        // Hide fun fact box
        funFactBox.style.transform = 'translateX(100%)';
    }

    function showFunFact(partId) {
        const facts = funFacts[partId];
        if (facts && facts.length > 0) {
            const randomFact = facts[Math.floor(Math.random() * facts.length)];
            funFactsViewed++;
            
            funFactBox.innerHTML = `
                <h4 style="margin: 0 0 10px 0; color: #ffd700;">🎓 Did You Know?</h4>
                <p style="margin: 0; font-size: 14px; line-height: 1.4;">${randomFact}</p>
                <div style="margin-top: 10px; display: flex; justify-content: space-between; align-items: center;">
                    <small style="opacity: 0.8;">Facts viewed: ${funFactsViewed}</small>
                    <button onclick="this.parentElement.parentElement.style.transform='translateX(100%)'" 
                            style="background: rgba(255,255,255,0.2); border: none; color: white; 
                                   padding: 5px 10px; border-radius: 5px; cursor: pointer;">
                        Got it! ✨
                    </button>
                </div>
            `;
            funFactBox.style.transform = 'translateX(0)';
            
            // Check for achievements
            checkAchievements(partId);
            
            // Auto-hide after 8 seconds
            setTimeout(() => {
                funFactBox.style.transform = 'translateX(100%)';
            }, 8000);
        }
    }

    function addPulseAnimation(element) {
        element.style.animation = 'pulse 0.6s ease-in-out';
        setTimeout(() => {
            element.style.animation = '';
        }, 600);
    }

    function showDescriptionBox(partId, targetElement) {
        const description = descriptions[partId];
        if (!description) return;

        // For hypothalamus, use the thalamus SVG element
        if (partId === 'hypothalamus') {
            targetElement = document.getElementById('thalamus');
        }
        
        // For brainstem parts (midbrain, pons, medulla), use the brainstem SVG element
        if (partId === 'midbrain' || partId === 'pons' || partId === 'medulla') {
            targetElement = document.getElementById('brainstem');
        }

        // Get the bounding box of the brain part
        const rect = targetElement.getBoundingClientRect();
        
        // Calculate connection point based on custom coordinates or use center as fallback
        const connectionPoint = description.connectionPoint || { x: 0.5, y: 0.5 };
        const centerX = rect.left + (rect.width * connectionPoint.x);
        const centerY = rect.top + (rect.height * connectionPoint.y);

        // Set description content with enhanced interactivity
        descriptionBox.innerHTML = `
            <h3>${description.title}</h3>
            <p>${description.description}</p>
            <div style="margin-top: 15px;">
                <button onclick="showFunFact('${partId}')" 
                        style="background: #4CAF50; color: white; border: none; padding: 8px 12px; 
                               border-radius: 5px; cursor: pointer; margin-right: 10px;">
                    🎯 Fun Fact!
                </button>
                <button onclick="startQuickQuiz('${partId}')" 
                        style="background: #2196F3; color: white; border: none; padding: 8px 12px; 
                               border-radius: 5px; cursor: pointer;">
                    🧩 Quick Quiz
                </button>
            </div>
            <div style="margin-top: 10px; font-size: 12px; color: #666;">
                Progress: ${partsExplored.size}/7 parts explored | Quiz Score: ${currentQuizScore}/${questionsAsked}
            </div>
            <button class="close-btn" onclick="this.parentElement.classList.remove('active'); document.querySelector('.connecting-line').classList.remove('active');">×</button>
        `;
        
        // Track exploration
        checkAchievements(partId);

        // Get the brain SVG container to position box on its left side
        const brainContainer = document.querySelector('.brain-svg');
        const containerRect = brainContainer.getBoundingClientRect();

        // Position the description box
        const boxWidth = 250;
        const boxHeight = 100;
        let boxX = containerRect.left - boxWidth - 80; // Position to the left of the brain image
        let boxY = centerY - boxHeight / 2;

        // Keep box within viewport
        if (boxX < 20) {
            boxX = 20; // Minimum left margin
        }
        if (boxY < 20) boxY = 20;
        if (boxY + boxHeight > window.innerHeight - 20) {
            boxY = window.innerHeight - boxHeight - 20;
        }

        // Set box position
        descriptionBox.style.left = boxX + 'px';
        descriptionBox.style.top = boxY + 'px';

        // Calculate line position
        const boxCenterX = boxX + boxWidth / 2;
        const boxCenterY = boxY + boxHeight / 2;

        // Create line from brain part to description box
        const deltaX = boxCenterX - centerX;
        const deltaY = boxCenterY - centerY;
        const length = Math.sqrt(deltaX * deltaX + deltaY * deltaY);
        const angle = Math.atan2(deltaY, deltaX) * 180 / Math.PI;

        connectingLine.style.left = centerX + 'px';
        connectingLine.style.top = centerY + 'px';
        connectingLine.style.width = length + 'px';
        connectingLine.style.transform = `rotate(${angle}deg)`;

        // Position the connection point dot
        connectionDot.style.left = (centerX - 4) + 'px'; // -4 to center the 8px dot
        connectionDot.style.top = (centerY - 4) + 'px';

        // Show elements
        descriptionBox.classList.add('active');
        connectingLine.classList.add('active');
        connectionDot.classList.add('active');
    }

    // Handle control list clicks
    listItems.forEach(item => {
        item.addEventListener('click', () => {
            // 1. Reset all items and paths to default state
            listItems.forEach(li => li.classList.remove('active'));
            interactivePaths.forEach(path => {
                path.style.fill = originalColors[path.id];
            });
            hideDescriptionBox();

            // 2. Highlight the clicked item and the corresponding SVG path
            const targetId = item.dataset.target;
            let targetPath = document.getElementById(targetId);
            
            // Handle hypothalamus case - use thalamus SVG element
            if (targetId === 'hypothalamus') {
                targetPath = document.getElementById('thalamus');
            }
            
            // Handle brainstem parts - use brainstem SVG element
            if (targetId === 'midbrain' || targetId === 'pons' || targetId === 'medulla') {
                targetPath = document.getElementById('brainstem');
            }

            if (targetPath) {
                item.classList.add('active');
                targetPath.style.fill = highlightColor;
                
                // Add pulse animation
                addPulseAnimation(targetPath);
                
                showDescriptionBox(targetId, targetPath);
                
                // Show fun fact after a short delay
                setTimeout(() => showFunFact(targetId), 1500);
            }
        });
    });

    // Handle direct brain part clicks
    interactivePaths.forEach(path => {
        path.addEventListener('click', (event) => {
            event.stopPropagation();
            
            // Reset all states
            listItems.forEach(li => li.classList.remove('active'));
            interactivePaths.forEach(p => {
                p.style.fill = originalColors[p.id];
            });

            // Highlight clicked path
            path.style.fill = highlightColor;
            
            // Add pulse animation
            addPulseAnimation(path);
            
            // Find and activate corresponding control item
            const correspondingItem = document.querySelector(`[data-target="${path.id}"]`);
            if (correspondingItem) {
                correspondingItem.classList.add('active');
            }

            // Show description
            showDescriptionBox(path.id, path);
            
            // Show fun fact after a short delay
            setTimeout(() => showFunFact(path.id), 1500);
        });

        // Add hover effects for better UX
        path.addEventListener('mouseenter', () => {
            if (!path.classList.contains('active')) {
                path.style.cursor = 'pointer';
                path.style.opacity = '0.9';
            }
        });

        path.addEventListener('mouseleave', () => {
            if (!path.classList.contains('active')) {
                path.style.opacity = '1';
            }
        });
    });

        // Hide description box when clicking outside
    document.addEventListener('click', (event) => {
        if (!descriptionBox.contains(event.target) && 
            !event.target.closest('#cerebrum, #cerebellum, #thalamus, #brainstem') &&
            !event.target.closest('.controls li')) {
            hideDescriptionBox();
            listItems.forEach(li => li.classList.remove('active'));
            interactivePaths.forEach(path => {
                path.style.fill = originalColors[path.id];
            });
        }
    });

    // Add special handling for thalamus clicks to show both thalamus and hypothalamus options
    const thalamusPath = document.getElementById('thalamus');
    if (thalamusPath) {
        thalamusPath.addEventListener('dblclick', (event) => {
            event.stopPropagation();
            
            // Show a quick selection for thalamus vs hypothalamus
            const selection = confirm('Click OK for Thalamus, Cancel for Hypothalamus');
            const selectedPart = selection ? 'thalamus' : 'hypothalamus';
            
            // Reset all states
            listItems.forEach(li => li.classList.remove('active'));
            interactivePaths.forEach(p => {
                p.style.fill = originalColors[p.id];
            });

            // Highlight clicked path
            thalamusPath.style.fill = highlightColor;
            
            // Find and activate corresponding control item
            const correspondingItem = document.querySelector(`[data-target="${selectedPart}"]`);
            if (correspondingItem) {
                correspondingItem.classList.add('active');
            }

            // Show description
            showDescriptionBox(selectedPart, thalamusPath);
        });
    }

    // Quiz questions for each brain part
    const quizQuestions = {
        cerebrum: [
            { q: "What percentage of your brain's weight is the cerebrum?", a: "About 85%", options: ["50%", "About 85%", "25%", "95%"] },
            { q: "Which side of the cerebrum controls language?", a: "Left side", options: ["Right side", "Left side", "Both sides", "Neither"] }
        ],
        cerebellum: [
            { q: "What does cerebellum mean in Latin?", a: "Little brain", options: ["Big brain", "Little brain", "Smart brain", "Fast brain"] },
            { q: "What percentage of all neurons are in the cerebellum?", a: "50%", options: ["10%", "25%", "50%", "75%"] }
        ],
        thalamus: [
            { q: "What is the thalamus often called?", a: "Gateway to consciousness", options: ["Memory center", "Gateway to consciousness", "Emotion hub", "Motor control"] },
            { q: "What percentage of sensory info goes through thalamus?", a: "98%", options: ["50%", "75%", "98%", "100%"] }
        ],
        hypothalamus: [
            { q: "What temperature does the hypothalamus maintain?", a: "98.6°F", options: ["96.8°F", "97.6°F", "98.6°F", "99.6°F"] },
            { q: "Which hormone does the hypothalamus NOT control?", a: "Insulin", options: ["Growth hormone", "Insulin", "ADH", "Oxytocin"] }
        ]
    };

    // Global quiz functions
    window.showFunFact = showFunFact;
    window.startQuickQuiz = function(partId) {
        const questions = quizQuestions[partId];
        if (!questions || questions.length === 0) {
            alert("🎓 Quiz coming soon for this part!");
            return;
        }
        
        const randomQuestion = questions[Math.floor(Math.random() * questions.length)];
        let optionsText = randomQuestion.q + "\n\n";
        randomQuestion.options.forEach((option, index) => {
            optionsText += `${index + 1}. ${option}\n`;
        });
        
        const userAnswer = prompt(optionsText + "\nEnter your choice (1-4):");
        const choiceIndex = parseInt(userAnswer) - 1;
        
        if (choiceIndex >= 0 && choiceIndex < randomQuestion.options.length) {
            const selectedAnswer = randomQuestion.options[choiceIndex];
            if (selectedAnswer === randomQuestion.a) {
                questionsAsked++;
                currentQuizScore++;
                alert(`🎉 Correct! Great job!\n\nScore: ${currentQuizScore}/${questionsAsked}`);
            } else {
                questionsAsked++;
                alert(`🤔 Not quite! The correct answer is: ${randomQuestion.a}\n\nScore: ${currentQuizScore}/${questionsAsked}`);
            }
        }
    };

    // Add special handling for brainstem clicks to show all brainstem parts
    const brainstemPath = document.getElementById('brainstem');
    if (brainstemPath) {
        brainstemPath.addEventListener('dblclick', (event) => {
            event.stopPropagation();
            
            // Show selection dialog for brainstem parts
            const brainstemOptions = [
                { key: 'brainstem', label: 'General Brainstem' },
                { key: 'midbrain', label: 'Midbrain' },
                { key: 'pons', label: 'Pons' },
                { key: 'medulla', label: 'Medulla Oblongata' }
            ];
            
            let optionText = 'Choose brainstem part:\n';
            brainstemOptions.forEach((option, index) => {
                optionText += `${index + 1}. ${option.label}\n`;
            });
            
            const userChoice = prompt(optionText + '\nEnter number (1-4):');
            const choiceIndex = parseInt(userChoice) - 1;
            
            if (choiceIndex >= 0 && choiceIndex < brainstemOptions.length) {
                const selectedPart = brainstemOptions[choiceIndex].key;
                
                // Reset all states
                listItems.forEach(li => li.classList.remove('active'));
                interactivePaths.forEach(p => {
                    p.style.fill = originalColors[p.id];
                });

                // Highlight clicked path
                brainstemPath.style.fill = highlightColor;
                
                // Find and activate corresponding control item
                const correspondingItem = document.querySelector(`[data-target="${selectedPart}"]`);
                if (correspondingItem) {
                    correspondingItem.classList.add('active');
                }

                // Show description
                showDescriptionBox(selectedPart, brainstemPath);
            }
        });
    }
});