const chatBox = document.getElementById("chatBox");

function addMessage(text, sender) {

    const msg = document.createElement("div");
    msg.className = sender;
    msg.innerText = text;

    chatBox.appendChild(msg);
    chatBox.scrollTop = chatBox.scrollHeight;

    if (sender === "bot") speak(text);
}

function sendMessage() {

    const input = document.getElementById("userInput");
    const text = input.value;

    if (!text) return;

    addMessage(text, "user");

    setTimeout(() => {
        const reply = getBotReply(text.toLowerCase());
        addMessage(reply, "bot");
    }, 600);

    input.value = "";
}

function startVoice() {

    const SpeechRecognition =
        window.SpeechRecognition || window.webkitSpeechRecognition;

    const recognition = new SpeechRecognition();
    recognition.lang = "en-US";

    recognition.start();

    recognition.onresult = (event) => {
        document.getElementById("userInput").value =
            event.results[0][0].transcript;
        sendMessage();
    };
}

function speak(text) {
    const speech = new SpeechSynthesisUtterance(text);
    window.speechSynthesis.speak(speech);
}

function getBotReply(msg) {

    if (msg.includes("workout")) return "Try 20 minutes cardio and pushups today.";

    if (msg.includes("lose weight")) return "Focus on calorie deficit, cardio, and HIIT.";

    if (msg.includes("gain muscle")) return "Strength training with protein-rich meals is best.";

    if (msg.includes("bmi")) {
        window.location.href = "bmi.html";
        return "Opening BMI calculator.";
    }

    if (msg.includes("progress")) {
        window.location.href = "progress.html";
        return "Opening progress tracker.";
    }

    return "Ask me about workouts, BMI, or progress.";
}