// =============================================
// AGRISMART AI - VOICE OUTPUT ASSISTANT
// =============================================

const listenButton = document.getElementById("listenButton");
const stopVoiceButton = document.getElementById("stopVoiceButton");
const voiceStatus = document.getElementById("voiceStatus");
const chatBox = document.getElementById("chatBox");


// =============================================
// 1. SELECTED LANGUAGE
// =============================================

function getSelectedLanguage() {
    return localStorage.getItem("agriLanguage") || "en";
}


// =============================================
// 2. LANGUAGE SETTINGS
// =============================================

const voiceLanguages = {
    en: "en-IN",
    kn: "kn-IN",
    hi: "hi-IN",
    ml: "ml-IN",
    te: "te-IN",
    ta: "ta-IN",
    tcy: "kn-IN"
};


// =============================================
// 3. GET AVAILABLE VOICE
// =============================================

function getAvailableVoice(languageCode) {

    const voices = window.speechSynthesis.getVoices();

    return voices.find(voice =>
        voice.lang.toLowerCase() === languageCode.toLowerCase()
    ) || voices.find(voice =>
        voice.lang.toLowerCase().startsWith(languageCode.split("-")[0])
    ) || null;
}


// =============================================
// 4. LISTEN TO CHATBOT ANSWER
// =============================================

listenButton.addEventListener("click", function () {

    if (!("speechSynthesis" in window)) {
        voiceStatus.textContent =
            "Voice output is not supported in this browser.";
        return;
    }

    const botMessages =
        chatBox.querySelectorAll(".bot-message");

    if (botMessages.length === 0) {
        voiceStatus.textContent =
            "No chatbot answer available.";
        return;
    }

    const latestAnswer =
        botMessages[botMessages.length - 1].textContent.trim();

    if (!latestAnswer) {
        voiceStatus.textContent =
            "No answer available.";
        return;
    }

    window.speechSynthesis.cancel();

    const selectedLanguage = getSelectedLanguage();

    const languageCode =
        voiceLanguages[selectedLanguage] || "en-IN";

    const speech =
        new SpeechSynthesisUtterance(latestAnswer);

    speech.lang = languageCode;
    speech.rate = 0.9;
    speech.pitch = 1;

    const selectedVoice = getAvailableVoice(languageCode);

    if (selectedVoice) {
        speech.voice = selectedVoice;
    }

    speech.onstart = function () {
        voiceStatus.textContent =
            "🔊 Speaking in " + languageCode + "...";
    };

    speech.onend = function () {
        voiceStatus.textContent =
            "Voice response completed.";
    };

    speech.onerror = function (event) {
        console.error("Speech error:", event.error);

        voiceStatus.textContent =
            "Voice playback failed. Check available browser voices.";
    };

    window.speechSynthesis.speak(speech);

});


// =============================================
// 5. STOP VOICE
// =============================================

stopVoiceButton.addEventListener("click", function () {

    window.speechSynthesis.cancel();

    voiceStatus.textContent = "Voice stopped.";

});


// =============================================
// 6. LOAD VOICES
// =============================================

if ("speechSynthesis" in window) {

    window.speechSynthesis.onvoiceschanged = function () {
        console.log(
            "Available speech voices:",
            window.speechSynthesis.getVoices()
        );
    };

}

console.log("AgriSmart AI voice output assistant loaded.");