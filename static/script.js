document.addEventListener("DOMContentLoaded", function () {

    // LANGUAGE TRANSLATIONS
    const translations = {
        en: {
            welcome: "Welcome to AgriSmart AI",
            tagline: "Your Smart Farming Assistant",
            features: "Our Smart Farming Features"
        },

        kn: {
            welcome: "ಅಗ್ರಿಸ್ಮಾರ್ಟ್ AI ಗೆ ಸುಸ್ವಾಗತ",
            tagline: "ನಿಮ್ಮ ಸ್ಮಾರ್ಟ್ ಕೃಷಿ ಸಹಾಯಕ",
            features: "ನಮ್ಮ ಸ್ಮಾರ್ಟ್ ಕೃಷಿ ವೈಶಿಷ್ಟ್ಯಗಳು"
        },

        hi: {
            welcome: "AgriSmart AI में आपका स्वागत है",
            tagline: "आपका स्मार्ट खेती सहायक",
            features: "हमारी स्मार्ट खेती की सुविधाएँ"
        },

        ml: {
            welcome: "AgriSmart AI-യിലേക്ക് സ്വാഗതം",
            tagline: "നിങ്ങളുടെ സ്മാർട്ട് കാർഷിക സഹായി",
            features: "ഞങ്ങളുടെ സ്മാർട്ട് കൃഷി സവിശേഷതകൾ"
        },

        te: {
            welcome: "AgriSmart AI కి స్వాగతం",
            tagline: "మీ స్మార్ట్ వ్యవసాయ సహాయకుడు",
            features: "మా స్మార్ట్ వ్యవసాయ సౌకర్యాలు"
        },

        ta: {
            welcome: "AgriSmart AI க்கு வரவேற்கிறோம்",
            tagline: "உங்கள் ஸ்மார்ட் விவசாய உதவியாளர்",
            features: "எங்கள் ஸ்மார்ட் விவசாய அம்சங்கள்"
        }
    };


    // LANGUAGE SELECTION
    const languageSelect = document.getElementById("languageSelect");

    if (languageSelect) {

        languageSelect.addEventListener("change", function () {

            const selectedLanguage = languageSelect.value;
            const languageData = translations[selectedLanguage];

            if (!languageData) {
                alert("Translation for this language is not available yet.");
                return;
            }

            document.querySelectorAll("[data-i18n]").forEach(element => {

                const key = element.getAttribute("data-i18n");

                if (languageData[key]) {
                    element.textContent = languageData[key];
                }

            });

        });

    }


    // CROP RECOMMENDATION
    const cropForm = document.getElementById("cropForm");
    const cropResult = document.getElementById("cropResult");

    if (cropForm) {

        cropForm.addEventListener("submit", async function (event) {

            event.preventDefault();

            const soil = document.getElementById("soil").value;
            const season = document.getElementById("season").value;
            const land_size = document.getElementById("land_size").value;

            cropResult.innerHTML = "Getting crop recommendations...";

            try {

                const response = await fetch("/recommend", {

                    method: "POST",

                    headers: {
                        "Content-Type": "application/json"
                    },

                    body: JSON.stringify({
                        soil: soil,
                        season: season,
                        land_size: land_size
                    })

                });

                const data = await response.json();

                if (!response.ok) {
                    throw new Error(data.error || "Something went wrong.");
                }

                cropResult.innerHTML = `
                    <h3>🌱 Recommended Crops</h3>
                    <p>${data.recommended_crops.join(", ") || "No suggestions available."}</p>
                    <p><strong>Land Size:</strong> ${data.land_size_acres} acres</p>
                    <p><strong>Note:</strong> ${data.note}</p>
                `;

            } catch (error) {

                cropResult.innerHTML = `<p>Error: ${error.message}</p>`;

            }

        });

    }

});