document.addEventListener("DOMContentLoaded", function () {

    const marketForm = document.getElementById("marketForm");
    const marketResults = document.getElementById("marketResults");
    const marketOutput = document.getElementById("marketOutput");

    const language = localStorage.getItem("agriLanguage") || "en";

    const translations = {
        en: {
            loading: "Checking market prices...",
            noPrices: "No sample prices found for this crop and location.",
            bestMarket: "Highest sample price",
            market: "Market",
            location: "Location",
            price: "Price per quintal",
            warning: "These are demonstration prices, not live market prices. Actual prices may differ.",
            error: "Unable to retrieve market prices. Please try again.",
            title: "Market Price Results"
        },
        kn: {
            loading: "ಮಾರುಕಟ್ಟೆ ಬೆಲೆಗಳನ್ನು ಪರಿಶೀಲಿಸಲಾಗುತ್ತಿದೆ...",
            noPrices: "ಈ ಬೆಳೆ ಮತ್ತು ಸ್ಥಳಕ್ಕೆ ಮಾದರಿ ಬೆಲೆಗಳು ಕಂಡುಬಂದಿಲ್ಲ.",
            bestMarket: "ಅತ್ಯಧಿಕ ಮಾದರಿ ಬೆಲೆ",
            market: "ಮಾರುಕಟ್ಟೆ",
            location: "ಸ್ಥಳ",
            price: "ಪ್ರತಿ ಕ್ವಿಂಟಾಲ್‌ಗೆ ಬೆಲೆ",
            warning: "ಇವು ಮಾದರಿ ಬೆಲೆಗಳು ಮಾತ್ರ. ನೈಜ ಮಾರುಕಟ್ಟೆ ಬೆಲೆಗಳಲ್ಲ.",
            error: "ಮಾರುಕಟ್ಟೆ ಬೆಲೆಗಳನ್ನು ಪಡೆಯಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.",
            title: "ಮಾರುಕಟ್ಟೆ ಬೆಲೆಗಳ ಫಲಿತಾಂಶ"
        },
        hi: {
            loading: "बाजार की कीमतें जाँची जा रही हैं...",
            noPrices: "इस फसल और स्थान के लिए नमूना कीमतें नहीं मिलीं।",
            bestMarket: "सबसे अधिक नमूना कीमत",
            market: "बाजार",
            location: "स्थान",
            price: "प्रति क्विंटल कीमत",
            warning: "ये केवल उदाहरण कीमतें हैं, वास्तविक बाजार कीमतें नहीं।",
            error: "बाजार की कीमतें प्राप्त नहीं हो सकीं। कृपया पुनः प्रयास करें।",
            title: "बाजार कीमतों के परिणाम"
        },
        ml: {
            loading: "വിപണി വിലകൾ പരിശോധിക്കുന്നു...",
            noPrices: "ഈ വിളയ്ക്കും സ്ഥലത്തിനും മാതൃകാ വിലകൾ കണ്ടെത്തിയില്ല.",
            bestMarket: "ഏറ്റവും ഉയർന്ന മാതൃകാ വില",
            market: "വിപണി",
            location: "സ്ഥലം",
            price: "ഒരു ക്വിന്റലിന്റെ വില",
            warning: "ഇവ മാതൃകാ വിലകൾ മാത്രമാണ്. യഥാർത്ഥ വിപണി വിലകളല്ല.",
            error: "വിപണി വിലകൾ ലഭ്യമാക്കാൻ കഴിഞ്ഞില്ല. വീണ്ടും ശ്രമിക്കുക.",
            title: "വിപണി വില ഫലങ്ങൾ"
        },
        te: {
            loading: "మార్కెట్ ధరలను తనిఖీ చేస్తున్నాము...",
            noPrices: "ఈ పంట మరియు ప్రాంతానికి నమూనా ధరలు లభించలేదు.",
            bestMarket: "అత్యధిక నమూనా ధర",
            market: "మార్కెట్",
            location: "ప్రాంతం",
            price: "క్వింటాల్‌కు ధర",
            warning: "ఇవి నమూనా ధరలు మాత్రమే. నిజమైన మార్కెట్ ధరలు కావు.",
            error: "మార్కెట్ ధరలను పొందలేకపోయాము. మళ్లీ ప్రయత్నించండి.",
            title: "మార్కెట్ ధరల ఫలితాలు"
        },
        ta: {
            loading: "சந்தை விலைகள் சரிபார்க்கப்படுகின்றன...",
            noPrices: "இந்த பயிர் மற்றும் இடத்திற்கு மாதிரி விலைகள் இல்லை.",
            bestMarket: "அதிகபட்ச மாதிரி விலை",
            market: "சந்தை",
            location: "இடம்",
            price: "ஒரு குவிண்டாலுக்கான விலை",
            warning: "இவை மாதிரி விலைகள் மட்டுமே. உண்மையான சந்தை விலைகள் அல்ல.",
            error: "சந்தை விலைகளைப் பெற முடியவில்லை. மீண்டும் முயற்சிக்கவும்.",
            title: "சந்தை விலை முடிவுகள்"
        },
        tcy: {
            loading: "ಮಾರುಕಟ್ಟೆ ಬೆಲೆಲೆನ್ ಪರಿಶೀಲನೆ ಮಲ್ಪುನ...",
            noPrices: "ಈ ಬೆಳೆ ಬೊಕ್ಕ ಸ್ಥಳಗ್ ಮಾದರಿ ಬೆಲೆಲು ಸಿಕ್ಕಿಜಿ.",
            bestMarket: "ಮಲ್ಲ ಬೆಲೆ",
            market: "ಮಾರುಕಟ್ಟೆ",
            location: "ಸ್ಥಳ",
            price: "ಒಂಜಿ ಕ್ವಿಂಟಾಲ್‌ಗ್ ಬೆಲೆ",
            warning: "ಈ ಬೆಲೆಲು ಮಾದರಿ ಮಾತ್ರ. ನಿಜವಾದ ಮಾರುಕಟ್ಟೆ ಬೆಲೆ ಆಪುಜಿ.",
            error: "ಮಾರುಕಟ್ಟೆ ಬೆಲೆಲೆನ್ ಪಡೆಯರೆ ಆವಂದಿಜಿ. ದಯಮಾಡಿ ಮತ್ತೊಮ್ಮೆ ಪ್ರಯತ್ನ ಮಲ್ಪುಲೆ.",
            title: "ಮಾರುಕಟ್ಟೆ ಬೆಲೆ ಫಲಿತಾಂಶ"
        }
    };

    const text = translations[language] || translations.en;

    marketForm.addEventListener("submit", async function (event) {

        event.preventDefault();

        const crop = document.getElementById("crop").value;
        const location = document.getElementById("location").value.trim();

        if (!crop || !location) {
            alert("Please select a crop and enter a location.");
            return;
        }

        marketResults.style.display = "block";
        marketOutput.innerHTML = `<p>${text.loading}</p>`;

        try {

            const response = await fetch("/api/market-prices", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    crop: crop,
                    location: location
                })
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error || text.error);
            }

            if (!data.prices || data.prices.length === 0) {
                marketOutput.innerHTML = `
                    <p>${text.noPrices}</p>
                    <p><strong>${text.warning}</strong></p>
                `;
                return;
            }

            let html = `
                <h3>${text.bestMarket}: ₹${Number(data.highest_price).toLocaleString("en-IN")}</h3>

                <div class="market-table-container">
                    <table>
                        <thead>
                            <tr>
                                <th>${text.market}</th>
                                <th>${text.location}</th>
                                <th>${text.price}</th>
                            </tr>
                        </thead>
                        <tbody>
            `;

            data.prices.forEach(function (item) {

                html += `
                    <tr>
                        <td>${escapeHTML(item.market)}</td>
                        <td>${escapeHTML(item.location)}</td>
                        <td>₹${Number(item.price_per_quintal).toLocaleString("en-IN")}</td>
                    </tr>
                `;

            });

            html += `
                        </tbody>
                    </table>
                </div>

                <p class="market-warning">
                    ${text.warning}
                </p>
            `;

            marketOutput.innerHTML = html;

        } catch (error) {

            marketOutput.innerHTML = `
                <p>${escapeHTML(error.message || text.error)}</p>
            `;

        }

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