// ==========================================
// AGRISMART AI - MULTILINGUAL CHATBOT
// ==========================================

document.addEventListener("DOMContentLoaded", function () {

    const chatForm = document.getElementById("chatForm");
    const chatBox = document.getElementById("chatBox");
    const userInput = document.getElementById("userMessage");
    const sendButton = document.getElementById("sendButton");

    // Check required HTML elements
    if (!chatForm || !chatBox || !userInput || !sendButton) {
        console.error("Chatbot HTML elements are missing.");
        return;
    }

    // Get selected language
    function getLanguage() {
        return localStorage.getItem("agriLanguage") || "en";
    }

    // Multilingual replies
    const replies = {

        en: {
            greeting: "Hello! 🌱 Welcome to AgriSmart AI. How can I help you with farming?",
            crop: "🌾 Crop advice: Rice, ragi, maize, groundnut and pulses may be suitable options. The right crop depends on your soil, water availability, season and local climate.",
            weather: "🌦 Weather advice: Check your local weather forecast. During heavy rainfall, provide proper drainage and avoid waterlogging.",
            cost: "💰 Cost advice: Reduce farming expenses by using quality seeds, soil-test-based fertilizers, efficient irrigation and careful labour planning.",
            market: "📈 Market advice: Compare prices in nearby markets before selling. Consider transport costs and market demand.",
            profit: "📊 Profit advice: Calculate cultivation costs, expected production and selling price before planting.",
            water: "💧 Water advice: Water requirements depend on the crop, soil and weather. Avoid overwatering.",
            thanks: "You're welcome! 🌱 Happy farming!",
            fallback: "I can help with crop selection, farming costs, weather, irrigation, market prices and profit planning. Please ask a farming-related question."
        },

        kn: {
            greeting: "ನಮಸ್ಕಾರ! 🌱 AgriSmart AI ಗೆ ಸ್ವಾಗತ. ಕೃಷಿಯಲ್ಲಿ ನಿಮಗೆ ಹೇಗೆ ಸಹಾಯ ಮಾಡಲಿ?",
            crop: "🌾 ಬೆಳೆ ಸಲಹೆ: ಭತ್ತ, ರಾಗಿ, ಮೆಕ್ಕೆಜೋಳ, ಶೇಂಗಾ ಮತ್ತು ಬೇಳೆಕಾಳುಗಳನ್ನು ಪರಿಗಣಿಸಬಹುದು. ಸೂಕ್ತ ಬೆಳೆ ಮಣ್ಣು, ನೀರು, ಹವಾಮಾನ ಮತ್ತು ಋತುವಿನ ಮೇಲೆ ಅವಲಂಬಿತವಾಗಿದೆ.",
            weather: "🌦 ಹವಾಮಾನ ಸಲಹೆ: ಸ್ಥಳೀಯ ಹವಾಮಾನ ಮುನ್ಸೂಚನೆಯನ್ನು ಪರಿಶೀಲಿಸಿ. ಹೆಚ್ಚು ಮಳೆಯಾದಾಗ ನೀರು ನಿಲ್ಲದಂತೆ ಸರಿಯಾದ ಚರಂಡಿ ವ್ಯವಸ್ಥೆ ಮಾಡಿ.",
            cost: "💰 ಕೃಷಿ ವೆಚ್ಚ ಕಡಿಮೆ ಮಾಡಲು ಮಣ್ಣಿನ ಪರೀಕ್ಷೆ ಆಧರಿಸಿ ಗೊಬ್ಬರ ಬಳಸಿ, ನೀರನ್ನು ಮಿತವಾಗಿ ಬಳಸಿ ಮತ್ತು ಕೃಷಿ ಕೆಲಸಗಳನ್ನು ಸರಿಯಾಗಿ ಯೋಜಿಸಿ.",
            market: "📈 ಮಾರುಕಟ್ಟೆ ಸಲಹೆ: ಬೆಳೆ ಮಾರುವ ಮೊದಲು ಹತ್ತಿರದ ಮಾರುಕಟ್ಟೆಗಳ ಬೆಲೆಗಳನ್ನು ಹೋಲಿಸಿ. ಸಾಗಣೆ ವೆಚ್ಚ ಮತ್ತು ಬೇಡಿಕೆಯನ್ನು ಗಮನಿಸಿ.",
            profit: "📊 ಲಾಭ ಹೆಚ್ಚಿಸಲು ಬಿತ್ತನೆಗೂ ಮೊದಲು ಕೃಷಿ ವೆಚ್ಚ, ನಿರೀಕ್ಷಿತ ಉತ್ಪಾದನೆ ಮತ್ತು ಮಾರಾಟ ಬೆಲೆಯನ್ನು ಲೆಕ್ಕ ಹಾಕಿ.",
            water: "💧 ನೀರಿನ ಸಲಹೆ: ನೀರಿನ ಅವಶ್ಯಕತೆ ಬೆಳೆ, ಮಣ್ಣು ಮತ್ತು ಹವಾಮಾನದ ಮೇಲೆ ಅವಲಂಬಿತವಾಗಿದೆ. ಅತಿಯಾಗಿ ನೀರು ಹಾಕಬೇಡಿ.",
            thanks: "ಧನ್ಯವಾದಗಳು! 🌱 ಉತ್ತಮ ಕೃಷಿ ಮಾಡಿ!",
            fallback: "ಬೆಳೆ ಆಯ್ಕೆ, ಕೃಷಿ ವೆಚ್ಚ, ಹವಾಮಾನ, ನೀರಾವರಿ, ಮಾರುಕಟ್ಟೆ ಬೆಲೆ ಮತ್ತು ಲಾಭದ ಬಗ್ಗೆ ನಾನು ಸಹಾಯ ಮಾಡಬಹುದು. ದಯವಿಟ್ಟು ಕೃಷಿಗೆ ಸಂಬಂಧಿಸಿದ ಪ್ರಶ್ನೆ ಕೇಳಿ."
        },

        hi: {
            greeting: "नमस्ते! 🌱 AgriSmart AI में आपका स्वागत है। मैं खेती में आपकी कैसे मदद कर सकता हूँ?",
            crop: "🌾 फसल सुझाव: धान, रागी, मक्का, मूंगफली और दालें विकल्प हो सकती हैं। सही फसल मिट्टी, पानी, मौसम और मौसम के अनुसार चुनें।",
            weather: "🌦 मौसम सलाह: स्थानीय मौसम पूर्वानुमान देखें। भारी बारिश के समय खेत में पानी जमा न होने दें।",
            cost: "💰 खेती का खर्च कम करने के लिए मिट्टी की जाँच के अनुसार खाद डालें, पानी बचाएँ और खेती के काम की योजना बनाएँ।",
            market: "📈 बाजार सलाह: फसल बेचने से पहले आसपास के बाजारों की कीमतों की तुलना करें।",
            profit: "📊 लाभ बढ़ाने के लिए खेती की लागत, संभावित उत्पादन और बिक्री मूल्य का पहले अनुमान लगाएँ।",
            water: "💧 पानी की जरूरत फसल, मिट्टी और मौसम पर निर्भर करती है। जरूरत से ज्यादा पानी न दें।",
            thanks: "आपका स्वागत है! 🌱 खुशहाल खेती करें!",
            fallback: "मैं फसल चयन, खेती की लागत, मौसम, सिंचाई, बाजार भाव और लाभ की योजना में मदद कर सकता हूँ। कृपया खेती से जुड़ा सवाल पूछें।"
        },

        ml: {
            greeting: "നമസ്കാരം! 🌱 AgriSmart AI-യിലേക്ക് സ്വാഗതം. കൃഷിയിൽ എങ്ങനെ സഹായിക്കാം?",
            crop: "🌾 വിള നിർദേശം: നെല്ല്, റാഗി, ചോളം, നിലക്കടല, പയർവർഗങ്ങൾ എന്നിവ പരിഗണിക്കാം. അനുയോജ്യമായ വിള മണ്ണ്, വെള്ളം, കാലാവസ്ഥ, സീസൺ എന്നിവയെ ആശ്രയിച്ചിരിക്കുന്നു.",
            weather: "🌦 കാലാവസ്ഥാ നിർദേശം: പ്രാദേശിക കാലാവസ്ഥാ പ്രവചനം പരിശോധിക്കുക. കനത്ത മഴയുള്ളപ്പോൾ വെള്ളം കെട്ടിനിൽക്കുന്നത് ഒഴിവാക്കുക.",
            cost: "💰 കൃഷിച്ചെലവ് കുറയ്ക്കാൻ മണ്ണ് പരിശോധനയുടെ അടിസ്ഥാനത്തിൽ വളം ഉപയോഗിക്കുക, വെള്ളം ലാഭിക്കുക.",
            market: "📈 വിപണി നിർദേശം: വിള വിൽക്കുന്നതിന് മുമ്പ് അടുത്തുള്ള വിപണികളിലെ വില താരതമ്യം ചെയ്യുക.",
            profit: "📊 ലാഭം വർധിപ്പിക്കാൻ കൃഷിച്ചെലവ്, പ്രതീക്ഷിക്കുന്ന ഉൽപ്പാദനം, വിൽപ്പനവില എന്നിവ കണക്കാക്കുക.",
            water: "💧 ജലാവശ്യം വിള, മണ്ണ്, കാലാവസ്ഥ എന്നിവയെ ആശ്രയിച്ചിരിക്കുന്നു. അമിതമായി വെള്ളം നൽകരുത്.",
            thanks: "നന്ദി! 🌱 സന്തോഷകരമായ കൃഷി ആശംസിക്കുന്നു!",
            fallback: "വിള തിരഞ്ഞെടുപ്പ്, കൃഷിച്ചെലവ്, കാലാവസ്ഥ, ജലസേചനം, വിപണിവില, ലാഭം എന്നിവയിൽ സഹായിക്കാം. കൃഷിയുമായി ബന്ധപ്പെട്ട ചോദ്യം ചോദിക്കൂ."
        },

        te: {
            greeting: "నమస్కారం! 🌱 AgriSmart AI కి స్వాగతం. వ్యవసాయంలో మీకు ఎలా సహాయం చేయగలను?",
            crop: "🌾 పంట సూచన: వరి, రాగి, మొక్కజొన్న, వేరుశెనగ మరియు పప్పుధాన్యాలను పరిగణించవచ్చు. సరైన పంట నేల, నీరు, వాతావరణం మరియు సీజన్‌పై ఆధారపడి ఉంటుంది.",
            weather: "🌦 వాతావరణ సూచన: స్థానిక వాతావరణ సూచనను పరిశీలించండి. భారీ వర్షాల సమయంలో పొలంలో నీరు నిల్వ ఉండకుండా చూడండి.",
            cost: "💰 వ్యవసాయ ఖర్చులు తగ్గించడానికి నేల పరీక్ష ఆధారంగా ఎరువులు వాడండి, నీటిని ఆదా చేయండి.",
            market: "📈 మార్కెట్ సలహా: పంటను అమ్మే ముందు సమీప మార్కెట్ల ధరలను పోల్చండి.",
            profit: "📊 లాభం పెంచడానికి సాగు ఖర్చు, అంచనా దిగుబడి మరియు అమ్మకపు ధరను ముందుగానే లెక్కించండి.",
            water: "💧 నీటి అవసరం పంట, నేల మరియు వాతావరణంపై ఆధారపడి ఉంటుంది. అధికంగా నీరు పెట్టకండి.",
            thanks: "ధన్యవాదాలు! 🌱 మంచి పంట పండించండి!",
            fallback: "పంట ఎంపిక, వ్యవసాయ ఖర్చులు, వాతావరణం, నీటిపారుదల, మార్కెట్ ధరలు మరియు లాభం గురించి సహాయం చేయగలను. వ్యవసాయ ప్రశ్న అడగండి."
        },

        ta: {
            greeting: "வணக்கம்! 🌱 AgriSmart AI-க்கு வரவேற்கிறோம். விவசாயத்தில் நான் எப்படி உதவலாம்?",
            crop: "🌾 பயிர் ஆலோசனை: நெல், ராகி, மக்காச்சோளம், நிலக்கடலை மற்றும் பருப்பு வகைகளைப் பரிசீலிக்கலாம். சரியான பயிர் மண், நீர், வானிலை மற்றும் பருவத்தைப் பொறுத்தது.",
            weather: "🌦 வானிலை ஆலோசனை: உள்ளூர் வானிலை முன்னறிவிப்பைப் பாருங்கள். கனமழையின் போது வயலில் நீர் தேங்காமல் பார்த்துக்கொள்ளுங்கள்.",
            cost: "💰 விவசாயச் செலவைக் குறைக்க மண் பரிசோதனை அடிப்படையில் உரமிடுங்கள், நீரைச் சிக்கனமாகப் பயன்படுத்துங்கள்.",
            market: "📈 சந்தை ஆலோசனை: பயிரை விற்பதற்கு முன் அருகிலுள்ள சந்தைகளின் விலைகளை ஒப்பிடுங்கள்.",
            profit: "📊 லாபத்தை அதிகரிக்க சாகுபடிச் செலவு, எதிர்பார்க்கப்படும் விளைச்சல் மற்றும் விற்பனை விலையை முன்கூட்டியே கணக்கிடுங்கள்.",
            water: "💧 நீர் தேவை பயிர், மண் மற்றும் வானிலையைப் பொறுத்தது. அதிகமாக நீர் பாய்ச்ச வேண்டாம்.",
            thanks: "நன்றி! 🌱 சிறந்த விவசாயம் செய்ய வாழ்த்துகள்!",
            fallback: "பயிர் தேர்வு, விவசாயச் செலவு, வானிலை, நீர்ப்பாசனம், சந்தை விலை மற்றும் லாபம் பற்றி உதவ முடியும். விவசாயக் கேள்வியைக் கேளுங்கள்."
        },

        tcy: {
            greeting: "ನಮಸ್ಕಾರ! 🌱 AgriSmart AI ಗ್ ಸ್ವಾಗತ. ಕೃಷಿ ವಿಷಯೊಡು ಎಂಚ ಸಹಾಯ ಮಲ್ಪೊಡು?",
            crop: "🌾 ಬೆಳೆ ಸಲಹೆ: ಭತ್ತ, ರಾಗಿ, ಮೆಕ್ಕೆಜೋಳ, ಶೇಂಗಾ ಮತ್ತು ಬೇಳೆಕಾಳುಗಳನ್ನು ಪರಿಗಣಿಸಬಹುದು.",
            weather: "🌦 ಹವಾಮಾನ ಸಲಹೆ: ಸ್ಥಳೀಯ ಹವಾಮಾನ ಮುನ್ಸೂಚನೆ ಪರಿಶೀಲಿಸಿ. ಜಾಸ್ತಿ ಮಳೆ ಬಂದಾಗ ನೀರು ನಿಲ್ಲದಂತೆ ನೋಡಿಕೊಳ್ಳಿ.",
            cost: "💰 ಕೃಷಿ ಖರ್ಚು ಕಡಿಮೆ ಮಾಡಲು ಮಣ್ಣಿನ ಪರೀಕ್ಷೆ ಆಧರಿಸಿ ಗೊಬ್ಬರ ಬಳಸಿ ಮತ್ತು ನೀರು ಉಳಿಸಿ.",
            market: "📈 ಮಾರುಕಟ್ಟೆ ಸಲಹೆ: ಬೆಳೆ ಮಾರುವ ಮೊದಲು ಹತ್ತಿರದ ಮಾರುಕಟ್ಟೆಗಳ ಬೆಲೆ ಹೋಲಿಸಿ.",
            profit: "📊 ಲಾಭ ಹೆಚ್ಚಿಸಲು ಕೃಷಿ ಖರ್ಚು, ಉತ್ಪಾದನೆ ಮತ್ತು ಮಾರಾಟ ಬೆಲೆಯನ್ನು ಮುಂಚಿತವಾಗಿ ಲೆಕ್ಕ ಹಾಕಿ.",
            water: "💧 ನೀರಿನ ಅವಶ್ಯಕತೆ ಬೆಳೆ, ಮಣ್ಣು ಮತ್ತು ಹವಾಮಾನದ ಮೇಲೆ ಅವಲಂಬಿತವಾಗಿದೆ.",
            thanks: "ಧನ್ಯವಾದ! 🌱 ಉತ್ತಮ ಕೃಷಿ ಮಾಡಿ!",
            fallback: "ಬೆಳೆ ಆಯ್ಕೆ, ಕೃಷಿ ಖರ್ಚು, ಹವಾಮಾನ, ನೀರಾವರಿ, ಮಾರುಕಟ್ಟೆ ಬೆಲೆ ಮತ್ತು ಲಾಭದ ಬಗ್ಗೆ ಸಹಾಯ ಮಾಡಬಹುದು."
        }
    };


    // Add messages to chat
    function addMessage(message, type) {

        const messageElement = document.createElement("div");

        messageElement.className =
            type === "user" ? "user-message" : "bot-message";

        messageElement.textContent = message;

        chatBox.appendChild(messageElement);

        chatBox.scrollTop = chatBox.scrollHeight;
    }


    // Generate reply
    function getReply(question) {

        const language = getLanguage();
        const t = replies[language] || replies.en;

        const text = question.toLowerCase().trim();

        // Greeting
        if (/^(hi|hello|hey|good morning|good afternoon|good evening)\b/i.test(text) ||
            /ನಮಸ್ಕಾರ|ನಮಸ್ತೆ|नमस्ते|నమస్కారం|வணக்கம்|നമസ്കാരം/.test(text)) {
            return t.greeting;
        }

        // Thanks
        if (/thank|ಧನ್ಯವಾದ|धन्यवाद|നന്ദി|ధన్యవాద|நன்றி/.test(text)) {
            return t.thanks;
        }

        // Crop
        if (/crop|rice|ragi|maize|groundnut|ಬೆಳೆ|ಭತ್ತ|ರಾಗಿ|फसल|വിള|పంట|பயிர்/.test(text)) {
            return t.crop;
        }

        // Weather
        if (/weather|rain|temperature|ಮಳೆ|ಹವಾಮಾನ|बारिश|मौसम|മഴ|കാലാവസ്ഥ|వర్షం|வானிலை/.test(text)) {
            return t.weather;
        }

        // Cost
        if (/cost|expense|money|ಖರ್ಚು|ವೆಚ್ಚ|खर्च|लागत|ചെലവ്|ఖర్చు|செலவு/.test(text)) {
            return t.cost;
        }

        // Market
        if (/market|price|sell|ಮಾರುಕಟ್ಟೆ|ಬೆಲೆ|ಮಾರಾಟ|बाजार|कीमत|വില|మార్కెట్|ధర|சந்தை|விலை/.test(text)) {
            return t.market;
        }

        // Profit
        if (/profit|income|loss|ಲಾಭ|ನಷ್ಟ|लाभ|मुनाफा|ലാഭം|లాభం|நன்மை/.test(text)) {
            return t.profit;
        }

        // Water
        if (/water|irrigation|ನೀರು|ನೀರಾವರಿ|पानी|सिंचाई|വെള്ളം|నీరు|நீர்/.test(text)) {
            return t.water;
        }

        return t.fallback;
    }


    // Send a message
    function sendMessage(message) {

        const question = message.trim();

        if (!question) {
            return;
        }

        addMessage(question, "user");

        userInput.value = "";

        sendButton.disabled = true;
        sendButton.textContent = "Thinking...";

        setTimeout(function () {

            const answer = getReply(question);

            addMessage(answer, "bot");

            sendButton.disabled = false;
            sendButton.textContent = "Send";

        }, 300);
    }


    // Handle Send button
    chatForm.addEventListener("submit", function (event) {

        event.preventDefault();

        sendMessage(userInput.value);

    });


    // Suggested questions
    window.askSuggestion = function (question) {
        sendMessage(question);
    };

    // Also support the old function name
    window.askQuestion = window.askSuggestion;


    console.log("AgriSmart AI chatbot loaded successfully.");

});