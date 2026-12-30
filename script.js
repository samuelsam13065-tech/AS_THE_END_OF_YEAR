
// SUPABASE DATABASE CONNECTION

const SUPABASE_URL = "https://ryohprznfaogstmrhheq.supabase.co";

// Paste your Supabase Publishable key between the quotes
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_wB9wrmTNXHnlB8f6u957nw_ee7AZePf";

const supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_PUBLISHABLE_KEY
);



const startButton = document.getElementById("startButton");
const questionArea = document.getElementById("questionArea");
const progressFill = document.getElementById("progressFill");
const stepCounter = document.getElementById("stepCounter");

const nextButton = document.getElementById("nextButton");
const backButton = document.getElementById("backButton");

const reflectionForm = document.getElementById("reflectionForm");
const successScreen = document.getElementById("successScreen");
const restartButton = document.getElementById("restartButton");

const totalSteps = 9;

let currentStep = 0;
let answers = {};

const questions = [
{
    field: "name",
    title: "What should we call you?",
    description: "Let's start with a little introduction.",
    type: "text",
    placeholder: "Enter your name...",
    optional: false
},

    {
        field: "experience",
        title: "How was your 2026?",
        description: "If you had to describe your entire year in one feeling, what would it be?",
        type: "radio",
        options: [
            ["Amazing", "✦ Amazing"],
            ["Good", "☀ Good"],
            ["Average", "◉ Average"],
            ["Difficult", "☂ Difficult"],
            ["Unforgettable", "✧ Unforgettable"]
        ]
    },

    {
        field: "memory",
        title: "What was your best memory of 2026?",
        description: "Think about that one moment you wish you could experience all over again.",
        type: "textarea",
        placeholder: "Tell us about a memory worth keeping..."
    },

    {
        field: "lesson",
        title: "What was your biggest lesson?",
        description: "Sometimes the hardest moments teach us the most valuable things.",
        type: "textarea",
        placeholder: "Something 2026 taught you..."
    },

    {
        field: "happy",
        title: "What made you genuinely happy?",
        description: "Maybe it was a person, a small moment, an achievement or something unexpected.",
        type: "textarea",
        placeholder: "What brought a smile to your face?"
    },

    {
        field: "sad",
        title: "What made you sad or disappointed?",
        description: "Not every chapter is easy. This is a space to express yourself honestly.",
        type: "textarea",
        placeholder: "Share whatever is on your mind..."
    },

    {
        field: "change",
        title: "What would you like to change?",
        description: "If you could rewrite one thing about your 2026, what would it be?",
        type: "textarea",
        placeholder: "Something you wish had been different..."
    },

    {
        field: "message",
        title: "What is your message for 2027?",
        description: "A dream, a promise, a wish or a message to your future self.",
        type: "textarea",
        placeholder: "Dear 2027, ..."
    },

    {
        field: "anonymous",
        title: "How would you like to share your story?",
        description: "Your thoughts matter. Choose whether your name should be associated with your response.",
        type: "checkbox"
    }

];

// START THE EXPERIENCE

startButton.addEventListener("click", () => {

    document.getElementById("experience").scrollIntoView({
        behavior: "smooth"
    });

});

// SAVE CURRENT ANSWER

function saveCurrentAnswer() {

    const question = questions[currentStep];
    const field = question.field;

    if (question.type === "radio") {

        const selected = questionArea.querySelector(
            'input[name="experience"]:checked'
        );

        answers[field] = selected ? selected.value : "";

    } else if (question.type === "checkbox") {

        answers[field] = questionArea.querySelector(
            "#anonymous"
        ).checked;

    } else {

        const input = questionArea.querySelector("[data-field]");

        answers[field] = input.value.trim();

    }

}

// RENDER QUESTION

function renderQuestion() {

    const question = questions[currentStep];

    const number = String(currentStep + 1).padStart(2, "0");

    stepCounter.innerHTML =
        `${number} <span>/ 09</span>`;

    progressFill.style.width =
        `${((currentStep + 1) / totalSteps) * 100}%`;

    backButton.disabled = currentStep === 0;

    nextButton.innerHTML =
        currentStep === totalSteps - 1
            ? 'FINISH REFLECTION <span>✦</span>'
            : 'CONTINUE <span>→</span>';

    let fieldHTML = "";

    if (question.type === "text") {

        fieldHTML = `
            <input
                class="question-input"
                type="text"
                id="answerInput"
                data-field
                maxlength="60"
                autocomplete="name"
                placeholder="${question.placeholder}"
            >
        `;

    }

    else if (question.type === "textarea") {

        fieldHTML = `
            <textarea
                class="question-input"
                id="answerInput"
                data-field
                maxlength="2000"
                rows="4"
                placeholder="${question.placeholder}"
            ></textarea>
        `;

    }

    else if (question.type === "radio") {

        fieldHTML = `
            <div class="experience-options">
                ${question.options.map(([value, label]) => `
                    <label class="experience-option">
                        <input
                            type="radio"
                            name="experience"
                            value="${value}"
                        >
                        <span>${label}</span>
                    </label>
                `).join("")}
            </div>
        `;

    }

    else if (question.type === "checkbox") {

        fieldHTML = `
            <label class="anonymous-choice">
                <input
                    type="checkbox"
                    id="anonymous"
                >

                <span>
                    <strong>Keep my response anonymous</strong>
                    <small>
                        Do not display my name with my response.
                    </small>
                </span>
            </label>
        `;

    }

    questionArea.innerHTML = `
        <div class="question-content">

            <p class="question-number">
                QUESTION ${number} / 09
            </p>

            <h2 class="question-title">
                ${question.title}
            </h2>

            <p class="question-description">
                ${question.description}
            </p>

            ${fieldHTML}

            <p class="error-message hidden" id="errorMessage">
                Please answer this question before continuing.
            </p>

        </div>
    `;

    // Restore previously entered answer

    if (question.type === "radio") {

        const previous = answers.experience;

        if (previous) {
            const option = questionArea.querySelector(
                `input[value="${previous}"]`
            );

            if (option) option.checked = true;
        }

    }

    else if (question.type === "checkbox") {

        questionArea.querySelector("#anonymous").checked =
            Boolean(answers.anonymous);

    }

    else {

        const input = questionArea.querySelector("[data-field]");

        input.value = answers[question.field] || "";

    }

}


// VALIDATE QUESTION

function validateCurrentQuestion() {

    const question = questions[currentStep];

    const error = document.getElementById("errorMessage");

    let valid = false;

    // NAME FIELD - MANDATORY
    if (question.field === "name") {

        const input = questionArea.querySelector("[data-field]");

        valid = input && input.value.trim().length > 0;

    }

    // OPTIONAL QUESTIONS
    else if (question.optional || question.type === "checkbox") {

        valid = true;

    }

    // RADIO QUESTIONS
    else if (question.type === "radio") {

        valid = Boolean(
            questionArea.querySelector(
                'input[name="experience"]:checked'
            )
        );

    }

    // TEXT QUESTIONS
    else {

        const input = questionArea.querySelector("[data-field]");

        valid = input && input.value.trim().length > 0;

    }

    if (!valid) {

        error.classList.remove("hidden");

        return false;

    }


    error.classList.add("hidden");

    return true;

}


// NEXT QUESTION

nextButton.addEventListener("click", () => {

    if (!validateCurrentQuestion()) {
        return;
    }

    saveCurrentAnswer();

    if (currentStep < totalSteps - 1) {

        currentStep++;

        renderQuestion();

    } else {

        finishReflection();

    }

});

// PREVIOUS QUESTION

backButton.addEventListener("click", () => {

    if (currentStep === 0) return;

    saveCurrentAnswer();

    currentStep--;

    renderQuestion();

});

// FINISH


// FINISH AND SAVE TO SUPABASE

async function finishReflection() {

    const originalButtonHTML = nextButton.innerHTML;

    nextButton.disabled = true;
    nextButton.innerHTML = "SAVING YOUR REFLECTION...";

    try {

        // Separate name and anonymous preference
        // from the remaining feedback answers

        const {
            name,
            anonymous,
            ...feedbackAnswers
        } = answers;

        // Save feedback to Supabase

        const { error } = await supabaseClient
            .from("feedback_responses")
            .insert([
                {
                    name: name.trim(),
                    answers: feedbackAnswers,
                    is_anonymous: Boolean(anonymous)
                }
            ]);

        // Check for database errors

        if (error) {
            throw error;
        }

        // Show success only after saving

        reflectionForm.classList.add("hidden");

        successScreen.classList.remove("hidden");

        progressFill.style.width = "100%";

        stepCounter.innerHTML = '09 <span>/ 09</span>';

        successScreen.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

        console.log("Feedback saved successfully!");

    } catch (error) {

        console.error("Supabase save error:", error);

        alert(
            "Sorry! Your feedback could not be saved. Please try again."
        );

    } finally {

        nextButton.disabled = false;
        nextButton.innerHTML = originalButtonHTML;

    }

}


// RESTART

restartButton.addEventListener("click", () => {

    currentStep = 0;

    answers = {};
    reflectionForm.classList.remove("hidden");

    successScreen.classList.add("hidden");

    renderQuestion();

    document.getElementById("experience").scrollIntoView({
        behavior: "smooth"
    });

});

// INITIALIZE

renderQuestion();