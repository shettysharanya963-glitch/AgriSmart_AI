document.addEventListener("DOMContentLoaded", function () {

    const translations = {
        en: {
            title: "Profit Estimator",
            heading: "Estimate Your Farming Profit",
            intro: "Calculate your expected income and profit based on farming expenses, production and selling price.",
            formTitle: "Enter Farming Details",
            crop: "Select Crop",
            chooseCrop: "Choose Crop",
            land: "Land Size (Acres)",
            production: "Expected Production (Quintals)",
            price: "Expected Selling Price (₹ per Quintal)",
            cost: "Total Farming Cost (₹)",
            button: "Calculate Profit",
            results: "Profit Estimation Results",
            report: "Profit Report",
            income: "Expected Income",
            expense: "Total Farming Cost",
            profit: "Estimated Profit",
            loss: "Estimated Loss",
            perAcre: "Profit/Loss per Acre",
            profitMessage: "Your farm is expected to make a profit.",
            lossMessage: "Your farm is expected to make a loss.",
            equalMessage: "Your expected income and expenses are equal.",
            note: "This is an estimate based on the values you entered. Actual production, selling prices and expenses may differ.",
            landLabel: "Land Size",
            productionLabel: "Expected Production",
            priceLabel: "Selling Price",
            invalid: "Please enter valid farming details."
        },

        kn: {
            title: "ಲಾಭ ಅಂದಾಜು",
            heading: "ನಿಮ್ಮ ಕೃಷಿ ಲಾಭವನ್ನು ಅಂದಾಜಿಸಿ",
            intro: "ಕೃಷಿ ವೆಚ್ಚ, ಉತ್ಪಾದನೆ ಮತ್ತು ಮಾರಾಟ ಬೆಲೆಯ ಆಧಾರದ ಮೇಲೆ ಆದಾಯ ಮತ್ತು ಲಾಭವನ್ನು ಲೆಕ್ಕಹಾಕಿ.",
            formTitle: "ಕೃಷಿ ವಿವರಗಳನ್ನು ನಮೂದಿಸಿ",
            crop: "ಬೆಳೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ",
            chooseCrop: "ಬೆಳೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ",
            land: "ಜಮೀನಿನ ಗಾತ್ರ (ಎಕರೆ)",
            production: "ನಿರೀಕ್ಷಿತ ಉತ್ಪಾದನೆ (ಕ್ವಿಂಟಾಲ್)",
            price: "ನಿರೀಕ್ಷಿತ ಮಾರಾಟ ಬೆಲೆ (₹ ಪ್ರತಿ ಕ್ವಿಂಟಾಲ್)",
            cost: "ಒಟ್ಟು ಕೃಷಿ ವೆಚ್ಚ (₹)",
            button: "ಲಾಭ ಲೆಕ್ಕಹಾಕಿ",
            results: "ಲಾಭದ ಅಂದಾಜು ಫಲಿತಾಂಶಗಳು",
            report: "ಲಾಭದ ವರದಿ",
            income: "ನಿರೀಕ್ಷಿತ ಆದಾಯ",
            expense: "ಒಟ್ಟು ಕೃಷಿ ವೆಚ್ಚ",
            profit: "ಅಂದಾಜು ಲಾಭ",
            loss: "ಅಂದಾಜು ನಷ್ಟ",
            perAcre: "ಪ್ರತಿ ಎಕರೆಗೆ ಲಾಭ/ನಷ್ಟ",
            profitMessage: "ನಿಮ್ಮ ಕೃಷಿಯಿಂದ ಲಾಭವಾಗುವ ನಿರೀಕ್ಷೆಯಿದೆ.",
            lossMessage: "ನಿಮ್ಮ ಕೃಷಿಯಲ್ಲಿ ನಷ್ಟವಾಗುವ ನಿರೀಕ್ಷೆಯಿದೆ.",
            equalMessage: "ನಿಮ್ಮ ಆದಾಯ ಮತ್ತು ವೆಚ್ಚ ಸಮಾನವಾಗಿವೆ.",
            note: "ಇದು ನೀವು ನಮೂದಿಸಿದ ಮೌಲ್ಯಗಳ ಆಧಾರದ ಅಂದಾಜು ಮಾತ್ರ. ನಿಜವಾದ ಉತ್ಪಾದನೆ, ಮಾರಾಟ ಬೆಲೆ ಮತ್ತು ವೆಚ್ಚಗಳು ಬದಲಾಗಬಹುದು.",
            landLabel: "ಜಮೀನಿನ ಗಾತ್ರ",
            productionLabel: "ನಿರೀಕ್ಷಿತ ಉತ್ಪಾದನೆ",
            priceLabel: "ಮಾರಾಟ ಬೆಲೆ",
            invalid: "ದಯವಿಟ್ಟು ಸರಿಯಾದ ಕೃಷಿ ವಿವರಗಳನ್ನು ನಮೂದಿಸಿ."
        },

        hi: {
            title: "लाभ अनुमान",
            heading: "अपना खेती का लाभ जानें",
            intro: "खेती के खर्च, उत्पादन और बिक्री मूल्य के आधार पर आय और लाभ की गणना करें।",
            formTitle: "खेती का विवरण दर्ज करें",
            crop: "फसल चुनें",
            chooseCrop: "फसल चुनें",
            land: "भूमि का आकार (एकड़)",
            production: "अनुमानित उत्पादन (क्विंटल)",
            price: "अनुमानित बिक्री मूल्य (₹ प्रति क्विंटल)",
            cost: "कुल खेती की लागत (₹)",
            button: "लाभ की गणना करें",
            results: "लाभ अनुमान परिणाम",
            report: "लाभ रिपोर्ट",
            income: "अनुमानित आय",
            expense: "कुल खेती की लागत",
            profit: "अनुमानित लाभ",
            loss: "अनुमानित नुकसान",
            perAcre: "प्रति एकड़ लाभ/नुकसान",
            profitMessage: "आपकी खेती से लाभ होने की उम्मीद है।",
            lossMessage: "आपकी खेती में नुकसान होने की उम्मीद है।",
            equalMessage: "आपकी आय और खर्च बराबर हैं।",
            note: "यह आपके द्वारा दर्ज किए गए मूल्यों पर आधारित अनुमान है। वास्तविक उत्पादन, बिक्री मूल्य और खर्च अलग हो सकते हैं।",
            landLabel: "भूमि का आकार",
            productionLabel: "अनुमानित उत्पादन",
            priceLabel: "बिक्री मूल्य",
            invalid: "कृपया खेती का सही विवरण दर्ज करें।"
        },

        ml: {
            title: "ലാഭ കണക്കുകൂട്ടൽ",
            heading: "നിങ്ങളുടെ കൃഷിയുടെ ലാഭം കണക്കാക്കുക",
            intro: "കൃഷിച്ചെലവ്, ഉൽപ്പാദനം, വിൽപ്പന വില എന്നിവയുടെ അടിസ്ഥാനത്തിൽ വരുമാനവും ലാഭവും കണക്കാക്കുക.",
            formTitle: "കൃഷി വിവരങ്ങൾ നൽകുക",
            crop: "വിള തിരഞ്ഞെടുക്കുക",
            chooseCrop: "വിള തിരഞ്ഞെടുക്കുക",
            land: "ഭൂമിയുടെ വിസ്തീർണം (ഏക്കർ)",
            production: "പ്രതീക്ഷിക്കുന്ന ഉൽപ്പാദനം (ക്വിന്റൽ)",
            price: "പ്രതീക്ഷിക്കുന്ന വിൽപ്പന വില (₹ ഓരോ ക്വിന്റലിനും)",
            cost: "ആകെ കൃഷിച്ചെലവ് (₹)",
            button: "ലാഭം കണക്കാക്കുക",
            results: "ലാഭ കണക്കുകൂട്ടൽ ഫലം",
            report: "ലാഭ റിപ്പോർട്ട്",
            income: "പ്രതീക്ഷിക്കുന്ന വരുമാനം",
            expense: "ആകെ കൃഷിച്ചെലവ്",
            profit: "പ്രതീക്ഷിക്കുന്ന ലാഭം",
            loss: "പ്രതീക്ഷിക്കുന്ന നഷ്ടം",
            perAcre: "ഒരു ഏക്കറിലെ ലാഭം/നഷ്ടം",
            profitMessage: "നിങ്ങളുടെ കൃഷിയിൽ ലാഭം ലഭിക്കുമെന്ന് പ്രതീക്ഷിക്കുന്നു.",
            lossMessage: "നിങ്ങളുടെ കൃഷിയിൽ നഷ്ടം ഉണ്ടാകുമെന്ന് പ്രതീക്ഷിക്കുന്നു.",
            equalMessage: "നിങ്ങളുടെ വരുമാനവും ചെലവും തുല്യമാണ്.",
            note: "നിങ്ങൾ നൽകിയ വിവരങ്ങളുടെ അടിസ്ഥാനത്തിലുള്ള ഒരു ഏകദേശ കണക്കാണിത്. യഥാർത്ഥ ഉൽപ്പാദനം, വില, ചെലവ് എന്നിവ വ്യത്യാസപ്പെടാം.",
            landLabel: "ഭൂമിയുടെ വിസ്തീർണം",
            productionLabel: "പ്രതീക്ഷിക്കുന്ന ഉൽപ്പാദനം",
            priceLabel: "വിൽപ്പന വില",
            invalid: "ദയവായി ശരിയായ കൃഷി വിവരങ്ങൾ നൽകുക."
        },

        te: {
            title: "లాభ అంచనా",
            heading: "మీ వ్యవసాయ లాభాన్ని అంచనా వేయండి",
            intro: "వ్యవసాయ ఖర్చులు, ఉత్పత్తి మరియు అమ్మకపు ధర ఆధారంగా ఆదాయం మరియు లాభాన్ని లెక్కించండి.",
            formTitle: "వ్యవసాయ వివరాలను నమోదు చేయండి",
            crop: "పంటను ఎంచుకోండి",
            chooseCrop: "పంటను ఎంచుకోండి",
            land: "భూమి పరిమాణం (ఎకరాలు)",
            production: "అంచనా ఉత్పత్తి (క్వింటాళ్లు)",
            price: "అంచనా అమ్మకపు ధర (₹ ప్రతి క్వింటాల్‌కు)",
            cost: "మొత్తం వ్యవసాయ ఖర్చు (₹)",
            button: "లాభాన్ని లెక్కించండి",
            results: "లాభ అంచనా ఫలితాలు",
            report: "లాభ నివేదిక",
            income: "అంచనా ఆదాయం",
            expense: "మొత్తం వ్యవసాయ ఖర్చు",
            profit: "అంచనా లాభం",
            loss: "అంచనా నష్టం",
            perAcre: "ఎకరానికి లాభం/నష్టం",
            profitMessage: "మీ వ్యవసాయంలో లాభం వస్తుందని అంచనా.",
            lossMessage: "మీ వ్యవసాయంలో నష్టం వస్తుందని అంచనా.",
            equalMessage: "మీ ఆదాయం మరియు ఖర్చులు సమానంగా ఉన్నాయి.",
            note: "ఇది మీరు నమోదు చేసిన విలువల ఆధారంగా చేసిన అంచనా మాత్రమే. నిజమైన ఉత్పత్తి, ధరలు మరియు ఖర్చులు మారవచ్చు.",
            landLabel: "భూమి పరిమాణం",
            productionLabel: "అంచనా ఉత్పత్తి",
            priceLabel: "అమ్మకపు ధర",
            invalid: "దయచేసి సరైన వ్యవసాయ వివరాలను నమోదు చేయండి."
        },

        ta: {
            title: "லாப மதிப்பீடு",
            heading: "உங்கள் விவசாய லாபத்தை கணக்கிடுங்கள்",
            intro: "விவசாய செலவு, உற்பத்தி மற்றும் விற்பனை விலையின் அடிப்படையில் வருமானத்தையும் லாபத்தையும் கணக்கிடுங்கள்.",
            formTitle: "விவசாய விவரங்களை உள்ளிடவும்",
            crop: "பயிரைத் தேர்ந்தெடுக்கவும்",
            chooseCrop: "பயிரைத் தேர்ந்தெடுக்கவும்",
            land: "நிலத்தின் அளவு (ஏக்கர்)",
            production: "எதிர்பார்க்கப்படும் உற்பத்தி (குவிண்டால்)",
            price: "எதிர்பார்க்கப்படும் விற்பனை விலை (₹ ஒரு குவிண்டாலுக்கு)",
            cost: "மொத்த விவசாய செலவு (₹)",
            button: "லாபத்தைக் கணக்கிடுங்கள்",
            results: "லாப மதிப்பீட்டு முடிவுகள்",
            report: "லாப அறிக்கை",
            income: "எதிர்பார்க்கப்படும் வருமானம்",
            expense: "மொத்த விவசாய செலவு",
            profit: "மதிப்பிடப்பட்ட லாபம்",
            loss: "மதிப்பிடப்பட்ட இழப்பு",
            perAcre: "ஒரு ஏக்கருக்கான லாபம்/இழப்பு",
            profitMessage: "உங்கள் விவசாயத்தில் லாபம் கிடைக்கும் என எதிர்பார்க்கப்படுகிறது.",
            lossMessage: "உங்கள் விவசாயத்தில் இழப்பு ஏற்படும் என எதிர்பார்க்கப்படுகிறது.",
            equalMessage: "உங்கள் வருமானமும் செலவும் சமமாக உள்ளன.",
            note: "நீங்கள் உள்ளிட்ட மதிப்புகளின் அடிப்படையிலான மதிப்பீடு இது. உண்மையான உற்பத்தி, விலை மற்றும் செலவுகள் மாறலாம்.",
            landLabel: "நிலத்தின் அளவு",
            productionLabel: "எதிர்பார்க்கப்படும் உற்பத்தி",
            priceLabel: "விற்பனை விலை",
            invalid: "தயவுசெய்து சரியான விவசாய விவரங்களை உள்ளிடவும்."
        },

        tcy: {
            title: "ಲಾಭದ ಲೆಕ್ಕ",
            heading: "ಕೃಷಿದ ಲಾಭ ಲೆಕ್ಕ ಮಲ್ಪುಲೆ",
            intro: "ಕೃಷಿ ಖರ್ಚು, ಉತ್ಪಾದನೆ ಬೊಕ್ಕ ಮಾರಾಟ ಬೆಲೆ ಆಧಾರಡ್ ಆದಾಯ ಬೊಕ್ಕ ಲಾಭ ಲೆಕ್ಕ ಮಲ್ಪುಲೆ.",
            formTitle: "ಕೃಷಿ ವಿವರ ನಮೂದಿಸಲೆ",
            crop: "ಬೆಳೆ ಆಯ್ಕೆ ಮಲ್ಪುಲೆ",
            chooseCrop: "ಬೆಳೆ ಆಯ್ಕೆ ಮಲ್ಪುಲೆ",
            land: "ಜಮೀನ್ದ ಗಾತ್ರ (ಎಕರೆ)",
            production: "ನಿರೀಕ್ಷಿತ ಉತ್ಪಾದನೆ (ಕ್ವಿಂಟಾಲ್)",
            price: "ನಿರೀಕ್ಷಿತ ಮಾರಾಟ ಬೆಲೆ (₹ ಒಂಜಿ ಕ್ವಿಂಟಾಲ್‌ಗ್)",
            cost: "ಒಟ್ಟು ಕೃಷಿ ಖರ್ಚು (₹)",
            button: "ಲಾಭ ಲೆಕ್ಕ ಮಲ್ಪುಲೆ",
            results: "ಲಾಭದ ಫಲಿತಾಂಶ",
            report: "ಲಾಭದ ವರದಿ",
            income: "ನಿರೀಕ್ಷಿತ ಆದಾಯ",
            expense: "ಒಟ್ಟು ಕೃಷಿ ಖರ್ಚು",
            profit: "ನಿರೀಕ್ಷಿತ ಲಾಭ",
            loss: "ನಿರೀಕ್ಷಿತ ನಷ್ಟ",
            perAcre: "ಒಂಜಿ ಎಕರೆಗ್ ಲಾಭ/ನಷ್ಟ",
            profitMessage: "ನಿಮ್ಮ ಕೃಷಿಡ್ ಲಾಭ ಆಪುಂಡು ಅಂದಾಜು.",
            lossMessage: "ನಿಮ್ಮ ಕೃಷಿಡ್ ನಷ್ಟ ಆಪುಂಡು ಅಂದಾಜು.",
            equalMessage: "ಆದಾಯ ಬೊಕ್ಕ ಖರ್ಚು ಸಮಾನ ಉಂಡು.",
            note: "ಈ ಲೆಕ್ಕ ನೀವು ಕೊರ್ಪಿನ ವಿವರದ ಆಧಾರಡ್ ಮಲ್ಪಿನ ಅಂದಾಜು ಮಾತ್ರ. ನಿಜವಾದ ಉತ್ಪಾದನೆ, ಬೆಲೆ ಬೊಕ್ಕ ಖರ್ಚು ಬದಲಾಪುಂಡು.",
            landLabel: "ಜಮೀನ್ದ ಗಾತ್ರ",
            productionLabel: "ನಿರೀಕ್ಷಿತ ಉತ್ಪಾದನೆ",
            priceLabel: "ಮಾರಾಟ ಬೆಲೆ",
            invalid: "ದಯಮಾಡಿ ಸರಿಯಾದ ಕೃಷಿ ವಿವರ ನಮೂದಿಸಲೆ."
        }
    };

    const language = localStorage.getItem("agriLanguage") || "en";
    const t = translations[language] || translations.en;

    // Translate the page
    document.querySelector(".topbar h2").textContent = t.title;
    document.querySelector(".welcome-section h1").textContent = t.heading;
    document.querySelector(".welcome-section p").textContent = t.intro;

    const cards = document.querySelectorAll(".form-card");
    cards[0].querySelector("h2").textContent = t.formTitle;
    cards[1].querySelector("h2").textContent = t.results;

    document.querySelector('label[for="crop"]').textContent = t.crop;
    document.querySelector('label[for="land_size"]').textContent = t.land;
    document.querySelector('label[for="production"]').textContent = t.production;
    document.querySelector('label[for="price"]').textContent = t.price;
    document.querySelector('label[for="cost"]').textContent = t.cost;

    document.querySelector("#crop option[value='']").textContent = t.chooseCrop;
    document.querySelector("#profitForm button").textContent = t.button;

    const profitForm = document.getElementById("profitForm");
    const profitResults = document.getElementById("profitResults");
    const profitOutput = document.getElementById("profitOutput");

    profitForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const crop = document.getElementById("crop").value;
        const landSize = Number(document.getElementById("land_size").value);
        const production = Number(document.getElementById("production").value);
        const price = Number(document.getElementById("price").value);
        const cost = Number(document.getElementById("cost").value);

        if (
            !crop ||
            !Number.isFinite(landSize) ||
            !Number.isFinite(production) ||
            !Number.isFinite(price) ||
            !Number.isFinite(cost) ||
            landSize <= 0 ||
            production <= 0 ||
            price <= 0 ||
            cost < 0
        ) {
            alert(t.invalid);
            return;
        }

        const income = production * price;
        const profit = income - cost;
        const profitPerAcre = profit / landSize;

        const formatCurrency = amount =>
            "₹" + Math.abs(amount).toLocaleString("en-IN", {
                maximumFractionDigits: 2
            });

        let message = profit > 0
            ? t.profitMessage
            : profit < 0
                ? t.lossMessage
                : t.equalMessage;

        profitOutput.innerHTML = `
            <div class="profit-summary">

                <h3>${t.report}: ${escapeHTML(crop)}</h3>

                <p><strong>${t.landLabel}:</strong> ${landSize} acres</p>

                <p><strong>${t.productionLabel}:</strong> ${production} quintals</p>

                <p><strong>${t.priceLabel}:</strong> ${formatCurrency(price)}</p>

                <hr>

                <p><strong>${t.income}:</strong> ${formatCurrency(income)}</p>

                <p><strong>${t.expense}:</strong> ${formatCurrency(cost)}</p>

                <h2>${profit >= 0 ? t.profit : t.loss}: ${formatCurrency(profit)}</h2>

                <p><strong>${t.perAcre}:</strong> ${formatCurrency(profitPerAcre)}</p>

                <p>${message}</p>

                <p class="market-warning">${t.note}</p>

            </div>
        `;

        profitResults.style.display = "block";

        profitResults.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

    });

    function escapeHTML(value) {
        return String(value).replace(/[&<>"']/g, function (character) {
            const entities = {
                "&": "&amp;",
                "<": "&lt;",
                ">": "&gt;",
                '"': "&quot;",
                "'": "&#39;"
            };

            return entities[character];
        });
    }

});