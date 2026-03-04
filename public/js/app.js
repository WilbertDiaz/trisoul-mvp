// State
const answers = { q1: null, q2: null, q3: null, q4: null };
let currentBranch = null;

// Quiz Logic Data Trees (matching the prompt specs)
const quizData = {
    // BRANCH A: Partner
    'A': {
        q2: {
            title: "What do you want to provoke?",
            options: [
                { val: 'A', text: 'Love & Romance' },
                { val: 'B', text: 'To Surprise' },
                { val: 'C', text: 'Reconciliation' },
                { val: 'D', text: 'A Lot of Intensity' }
            ]
        },
        q3: {
            title: "What energy best describes them?",
            options: [
                { val: 'A', text: 'Sweet & Tender' },
                { val: 'B', text: 'Elegant & Sophisticated' },
                { val: 'C', text: 'Fun & Playful' },
                { val: 'D', text: 'Passionate & Bold' }
            ]
        },
        q4: {
            title: "What do they usually prefer?",
            options: [
                { val: 'A', text: 'Beautiful Flowers' },
                { val: 'B', text: 'Delicious Chocolates' },
                { val: 'C', text: 'A Heartfelt Letter' },
                { val: 'D', text: 'Absolutely Everything' }
            ]
        }
    },
    // BRANCH B: Friend
    'B': {
        q2: {
            title: "What's the occasion?",
            options: [
                { val: 'A', text: 'Happy Birthday' },
                { val: 'B', text: 'A Big Achievement' },
                { val: 'C', text: 'Deep Gratitude' },
                { val: 'D', text: 'Just Because' }
            ]
        },
        q3: {
            title: "What's their general style?",
            options: [
                { val: 'A', text: 'Relaxed & Chill' },
                { val: 'B', text: 'Highly Energetic' },
                { val: 'C', text: 'Artistic & Creative' },
                { val: 'D', text: 'Sarcastic & Witty' }
            ]
        },
        q4: {
            title: "What kind of gift hits the spot?",
            options: [
                { val: 'A', text: 'Something Fun' },
                { val: 'B', text: 'Something Meaningful' },
                { val: 'C', text: 'Something Edible' },
                { val: 'D', text: 'Something Completely Unexpected' }
            ]
        }
    },
    // BRANCH C: Family
    'C': {
        q2: {
            title: "Who exactly is this for?",
            options: [
                { val: 'A', text: 'Mom' },
                { val: 'B', text: 'Dad' },
                { val: 'C', text: 'Sibling' },
                { val: 'D', text: 'Other Relative' }
            ]
        },
        q3: {
            title: "What do you want to transmit?",
            options: [
                { val: 'A', text: 'Endless Gratitude' },
                { val: 'B', text: 'Immense Pride' },
                { val: 'C', text: 'Pure Affection' },
                { val: 'D', text: 'Unwavering Support' }
            ]
        },
        q4: {
            title: "What's their gifting preference?",
            options: [
                { val: 'A', text: 'Sweet Treats' },
                { val: 'B', text: 'Emotional Keepsakes' },
                { val: 'C', text: 'Practical Items' },
                { val: 'D', text: 'Big Surprises' }
            ]
        }
    },
    // BRANCH D: Special Someone
    'D': {
        q2: {
            title: "What stage are you in?",
            options: [
                { val: 'A', text: 'Just getting to know them' },
                { val: 'B', text: 'Friendly Flirting' },
                { val: 'C', text: 'First Date Phase' },
                { val: 'D', text: 'They have no idea' }
            ]
        },
        q3: {
            title: "What do you want them to feel?",
            options: [
                { val: 'A', text: 'Great Curiosity' },
                { val: 'B', text: 'Genuine Interest' },
                { val: 'C', text: 'Deep Connection' },
                { val: 'D', text: 'Instant Impact' }
            ]
        },
        q4: {
            title: "How risky are we playing it?",
            options: [
                { val: 'A', text: 'Very Subtle' },
                { val: 'B', text: 'Somewhere in the middle' },
                { val: 'C', text: 'Direct & Clear' },
                { val: 'D', text: 'Extremely Direct' }
            ]
        }
    }
};

// UI Navigation Functions
function showStep(stepId, stepNum = 0) {
    const currentActive = document.querySelector('.step-card.active');

    const finishTransition = () => {
        document.querySelectorAll('.step-card').forEach(el => {
            el.classList.remove('active');
            el.classList.remove('fade-out');
        });

        const nextStep = document.getElementById(`step-${stepId}`);
        if (nextStep) {
            nextStep.classList.add('active');
        }
        updateProgress(stepNum);
    };

    if (currentActive && currentActive.id !== `step-${stepId}`) {
        currentActive.classList.add('fade-out');
        setTimeout(finishTransition, 400); // CSS fade out transition duration
    } else {
        finishTransition();
    }
}

function updateProgress(stepNum) {
    const progressWrapper = document.getElementById('progress-wrapper');
    if (!progressWrapper) return;
    const progressFill = document.getElementById('progress-fill');
    const progressText = document.getElementById('progress-text');

    if (stepNum === 0 || stepNum >= 6) {
        progressWrapper.style.opacity = '0';
        setTimeout(() => progressWrapper.style.display = 'none', 500);
    } else {
        progressWrapper.style.display = 'block';

        // Allow display: block to render before changing opacity for transition
        setTimeout(() => {
            progressWrapper.style.opacity = '1';

            let percent = 0;
            let label = "";
            if (stepNum === 1) { percent = 20; label = "Step 1 of 5"; }
            else if (stepNum === 2) { percent = 40; label = "Step 2 of 5"; }
            else if (stepNum === 3) { percent = 60; label = "Step 3 of 5"; }
            else if (stepNum === 4) { percent = 80; label = "Step 4 of 5"; }
            else if (stepNum === 5) { percent = 100; label = "Final Step"; }

            progressFill.style.width = `${percent}%`;
            progressText.textContent = label;
        }, 50);
    }
}

function startQuiz() {
    showStep('q1', 1);
}

function selectAnswer(questionNumber, value) {
    // Save response
    answers[`q${questionNumber}`] = value;

    if (questionNumber === 1) {
        currentBranch = value;
        renderDynamicQuestion(2);
        showStep('q2', 2);
    }
    else if (questionNumber === 2) {
        renderDynamicQuestion(3);
        showStep('q3', 3);
    }
    else if (questionNumber === 3) {
        renderDynamicQuestion(4);
        showStep('q4', 4);
    }
    else if (questionNumber === 4) {
        showStep('contact', 5);
    }
}

function renderDynamicQuestion(qNum) {
    const branchData = quizData[currentBranch][`q${qNum}`];

    // Set title
    document.getElementById(`q${qNum}-title`).textContent = branchData.title;

    // Render options
    const container = document.getElementById(`q${qNum}-options`);
    container.innerHTML = '';

    branchData.options.forEach(opt => {
        const btn = document.createElement('button');
        btn.className = 'option-btn';
        btn.textContent = opt.text;
        btn.onclick = () => selectAnswer(qNum, opt.val);
        container.appendChild(btn);
    });
}

// Form Submission
async function submitForm(e) {
    e.preventDefault();

    const submitBtn = document.getElementById('submit-btn');
    submitBtn.disabled = true;
    submitBtn.textContent = "Processing...";

    const emailValue = document.getElementById('email').value;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(emailValue)) {
        alert("Please enter a valid email address.");
        submitBtn.disabled = false;
        submitBtn.textContent = "Reveal My Gift";
        return;
    }

    // Collect contact data
    const customer = {
        name: document.getElementById('name').value,
        email: emailValue,
        whatsapp: document.getElementById('whatsapp').value,
        specialDate: document.getElementById('specialDate').value || null
    };

    const payload = {
        customer,
        quiz_raw: answers
    };

    showStep('loading', 6);

    try {
        const response = await fetch('/api/form/submit', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(payload)
        });

        const result = await response.json();

        if (response.ok && result.success) {
            displayResult(result.data);
        } else {
            alert("Oops! Something went wrong: " + (result.error || "Unknown error"));
            showStep('contact', 5);
            submitBtn.disabled = false;
            submitBtn.textContent = "Reveal My Gift";
        }
    } catch (err) {
        console.error(err);
        alert("Network error. Please try again.");
        showStep('contact', 5);
        submitBtn.disabled = false;
        submitBtn.textContent = "Reveal My Gift";
    }
}

function displayResult(giftData) {
    document.getElementById('result-category').textContent = giftData.category;
    document.getElementById('result-title').textContent = giftData.label;
    document.getElementById('result-desc').textContent = giftData.text;

    const imgContainer = document.getElementById('result-image-container');
    if (giftData.imageUrls && giftData.imageUrls.length > 0) {
        // Note: Since we don't have actual images hosted yet, this serves as a skeleton
        // imgContainer.style.backgroundImage = `url('${giftData.imageUrls[0]}')`;
        imgContainer.style.display = 'block';

        // Fallback UI to represent image dynamically using CSS gradient
        imgContainer.style.background = 'linear-gradient(45deg, #FFDAB9, #F08080)';
        imgContainer.innerHTML = `<p style="color: white; padding-top: 110px; font-weight: bold; text-align: center;">${giftData.label} Image Placeholder</p>`;
    } else {
        imgContainer.style.display = 'none';
    }

    showStep('result', 7);
}
