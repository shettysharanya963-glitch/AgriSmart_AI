// ======================================
// AGRISMART AI - WEATHER AND RISK ANALYSIS
// ======================================

document.addEventListener("DOMContentLoaded", function () {

    const weatherForm = document.getElementById("weatherForm");

    const locationInput = document.getElementById("location");

    const results = document.getElementById("weatherResults");

    const currentWeather = document.getElementById("currentWeather");

    const forecastWeather = document.getElementById("forecastWeather");

    const weatherRisks = document.getElementById("weatherRisks");


    // ======================================
    // LANGUAGE TRANSLATIONS
    // ======================================

    const weatherTranslations = {

        en: {
            loading: "Fetching weather information...",
            temperature: "Temperature",
            feelsLike: "Feels Like",
            humidity: "Humidity",
            rainfall: "Rainfall",
            wind: "Wind Speed",
            forecast: "Date",
            maximum: "Maximum Temperature",
            minimum: "Minimum Temperature",
            rainProbability: "Rain Probability",
            riskTitle: "Farming Risk Analysis",
            noRisk: "No major weather risks detected from this forecast.",
            heavyRain: "Heavy rainfall may affect crops and field activities.",
            highTemperature: "High temperature may cause heat stress in crops.",
            lowTemperature: "Low temperature may affect sensitive crops.",
            strongWind: "Strong winds may damage crops or structures.",
            rainfallRisk: "High rainfall probability. Check field drainage.",
            error: "Unable to get weather information. Please try again.",
            notFound: "Location not found. Please enter a valid city or village.",
            demoNote: "Weather-based risk alerts are estimates, not guaranteed predictions.",
            degrees: "°C"
        },

        kn: {
            loading: "ಹವಾಮಾನ ಮಾಹಿತಿಯನ್ನು ಪಡೆಯಲಾಗುತ್ತಿದೆ...",
            temperature: "ತಾಪಮಾನ",
            feelsLike: "ಅನುಭವವಾಗುವ ತಾಪಮಾನ",
            humidity: "ತೇವಾಂಶ",
            rainfall: "ಮಳೆ",
            wind: "ಗಾಳಿಯ ವೇಗ",
            forecast: "ದಿನಾಂಕ",
            maximum: "ಗರಿಷ್ಠ ತಾಪಮಾನ",
            minimum: "ಕನಿಷ್ಠ ತಾಪಮಾನ",
            rainProbability: "ಮಳೆಯ ಸಾಧ್ಯತೆ",
            riskTitle: "ಕೃಷಿ ಅಪಾಯ ವಿಶ್ಲೇಷಣೆ",
            noRisk: "ಈ ಮುನ್ಸೂಚನೆಯಲ್ಲಿ ಪ್ರಮುಖ ಹವಾಮಾನ ಅಪಾಯಗಳು ಕಂಡುಬಂದಿಲ್ಲ.",
            heavyRain: "ಭಾರೀ ಮಳೆಯು ಬೆಳೆಗಳು ಮತ್ತು ಕೃಷಿ ಚಟುವಟಿಕೆಗಳ ಮೇಲೆ ಪರಿಣಾಮ ಬೀರಬಹುದು.",
            highTemperature: "ಹೆಚ್ಚಿನ ತಾಪಮಾನವು ಬೆಳೆಗಳಿಗೆ ಉಷ್ಣ ಒತ್ತಡ ಉಂಟುಮಾಡಬಹುದು.",
            lowTemperature: "ಕಡಿಮೆ ತಾಪಮಾನವು ಸೂಕ್ಷ್ಮ ಬೆಳೆಗಳ ಮೇಲೆ ಪರಿಣಾಮ ಬೀರಬಹುದು.",
            strongWind: "ಬಲವಾದ ಗಾಳಿಯು ಬೆಳೆಗಳಿಗೆ ಹಾನಿ ಉಂಟುಮಾಡಬಹುದು.",
            rainfallRisk: "ಮಳೆಯ ಸಾಧ್ಯತೆ ಹೆಚ್ಚಿದೆ. ಹೊಲದ ನೀರು ಹರಿಯುವ ವ್ಯವಸ್ಥೆಯನ್ನು ಪರಿಶೀಲಿಸಿ.",
            error: "ಹವಾಮಾನ ಮಾಹಿತಿ ಪಡೆಯಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.",
            notFound: "ಸ್ಥಳ ಕಂಡುಬಂದಿಲ್ಲ. ಸರಿಯಾದ ಊರು ಅಥವಾ ನಗರದ ಹೆಸರನ್ನು ನಮೂದಿಸಿ.",
            demoNote: "ಹವಾಮಾನ ಆಧಾರಿತ ಅಪಾಯ ಸೂಚನೆಗಳು ಅಂದಾಜುಗಳು ಮಾತ್ರ.",
            degrees: "°C"
        },

        hi: {
            loading: "मौसम की जानकारी प्राप्त की जा रही है...",
            temperature: "तापमान",
            feelsLike: "महसूस होने वाला तापमान",
            humidity: "नमी",
            rainfall: "वर्षा",
            wind: "हवा की गति",
            forecast: "तारीख",
            maximum: "अधिकतम तापमान",
            minimum: "न्यूनतम तापमान",
            rainProbability: "बारिश की संभावना",
            riskTitle: "खेती के जोखिम का विश्लेषण",
            noRisk: "इस पूर्वानुमान में कोई बड़ा मौसम जोखिम नहीं मिला।",
            heavyRain: "भारी बारिश फसलों और खेत के काम को प्रभावित कर सकती है।",
            highTemperature: "अधिक तापमान फसलों में गर्मी का तनाव पैदा कर सकता है।",
            lowTemperature: "कम तापमान संवेदनशील फसलों को प्रभावित कर सकता है।",
            strongWind: "तेज हवाएं फसलों को नुकसान पहुंचा सकती हैं।",
            rainfallRisk: "बारिश की संभावना अधिक है। खेत में जल निकासी जांचें।",
            error: "मौसम की जानकारी नहीं मिल सकी। कृपया फिर प्रयास करें।",
            notFound: "स्थान नहीं मिला। सही गांव या शहर का नाम दर्ज करें।",
            demoNote: "मौसम आधारित जोखिम चेतावनियां अनुमान हैं, निश्चित भविष्यवाणी नहीं।",
            degrees: "°C"
        },

        ml: {
            loading: "കാലാവസ്ഥാ വിവരങ്ങൾ ലഭ്യമാക്കുന്നു...",
            temperature: "താപനില",
            feelsLike: "അനുഭവപ്പെടുന്ന താപനില",
            humidity: "ഈർപ്പം",
            rainfall: "മഴ",
            wind: "കാറ്റിന്റെ വേഗത",
            forecast: "തീയതി",
            maximum: "പരമാവധി താപനില",
            minimum: "കുറഞ്ഞ താപനില",
            rainProbability: "മഴയുടെ സാധ്യത",
            riskTitle: "കൃഷി അപകട വിശകലനം",
            noRisk: "ഈ പ്രവചനത്തിൽ പ്രധാന കാലാവസ്ഥാ അപകടങ്ങൾ കണ്ടെത്തിയില്ല.",
            heavyRain: "കനത്ത മഴ വിളകളെയും കൃഷിപ്പണികളെയും ബാധിച്ചേക്കാം.",
            highTemperature: "ഉയർന്ന താപനില വിളകൾക്ക് ചൂട് സമ്മർദ്ദം ഉണ്ടാക്കാം.",
            lowTemperature: "കുറഞ്ഞ താപനില സെൻസിറ്റീവ് വിളകളെ ബാധിച്ചേക്കാം.",
            strongWind: "ശക്തമായ കാറ്റ് വിളകൾക്ക് നാശം വരുത്താം.",
            rainfallRisk: "മഴയ്ക്ക് കൂടുതൽ സാധ്യതയുണ്ട്. വയലിലെ നീർവാർച്ച പരിശോധിക്കുക.",
            error: "കാലാവസ്ഥാ വിവരങ്ങൾ ലഭിച്ചില്ല. വീണ്ടും ശ്രമിക്കുക.",
            notFound: "സ്ഥലം കണ്ടെത്തിയില്ല. ശരിയായ സ്ഥലനാമം നൽകുക.",
            demoNote: "കാലാവസ്ഥാ അപകട മുന്നറിയിപ്പുകൾ ഏകദേശ കണക്കുകളാണ്.",
            degrees: "°C"
        },

        te: {
            loading: "వాతావరణ సమాచారం పొందుతోంది...",
            temperature: "ఉష్ణోగ్రత",
            feelsLike: "అనుభూతి ఉష్ణోగ్రత",
            humidity: "తేమ",
            rainfall: "వర్షపాతం",
            wind: "గాలి వేగం",
            forecast: "తేదీ",
            maximum: "గరిష్ట ఉష్ణోగ్రత",
            minimum: "కనిష్ట ఉష్ణోగ్రత",
            rainProbability: "వర్షం పడే అవకాశం",
            riskTitle: "వ్యవసాయ ప్రమాద విశ్లేషణ",
            noRisk: "ఈ అంచనాలో ప్రధాన వాతావరణ ప్రమాదాలు కనిపించలేదు.",
            heavyRain: "భారీ వర్షం పంటలు మరియు వ్యవసాయ పనులను ప్రభావితం చేయవచ్చు.",
            highTemperature: "అధిక ఉష్ణోగ్రత పంటలకు వేడి ఒత్తిడిని కలిగించవచ్చు.",
            lowTemperature: "తక్కువ ఉష్ణోగ్రత సున్నితమైన పంటలను ప్రభావితం చేయవచ్చు.",
            strongWind: "బలమైన గాలులు పంటలకు నష్టం కలిగించవచ్చు.",
            rainfallRisk: "వర్షం పడే అవకాశం ఎక్కువగా ఉంది. పొలంలో నీటి పారుదలను తనిఖీ చేయండి.",
            error: "వాతావరణ సమాచారం పొందలేకపోయాము. మళ్లీ ప్రయత్నించండి.",
            notFound: "ప్రాంతం కనుగొనబడలేదు. సరైన గ్రామం లేదా నగరం పేరు నమోదు చేయండి.",
            demoNote: "వాతావరణ ఆధారిత ప్రమాద హెచ్చరికలు అంచనాలు మాత్రమే.",
            degrees: "°C"
        },

        ta: {
            loading: "வானிலை தகவல்கள் பெறப்படுகின்றன...",
            temperature: "வெப்பநிலை",
            feelsLike: "உணரப்படும் வெப்பநிலை",
            humidity: "ஈரப்பதம்",
            rainfall: "மழைப்பொழிவு",
            wind: "காற்றின் வேகம்",
            forecast: "தேதி",
            maximum: "அதிகபட்ச வெப்பநிலை",
            minimum: "குறைந்தபட்ச வெப்பநிலை",
            rainProbability: "மழை பெய்யும் வாய்ப்பு",
            riskTitle: "விவசாய ஆபத்து பகுப்பாய்வு",
            noRisk: "இந்த முன்னறிவிப்பில் பெரிய வானிலை ஆபத்துகள் கண்டறியப்படவில்லை.",
            heavyRain: "கனமழை பயிர்களையும் விவசாயப் பணிகளையும் பாதிக்கலாம்.",
            highTemperature: "அதிக வெப்பநிலை பயிர்களுக்கு வெப்ப அழுத்தத்தை ஏற்படுத்தலாம்.",
            lowTemperature: "குறைந்த வெப்பநிலை உணர்திறன் கொண்ட பயிர்களை பாதிக்கலாம்.",
            strongWind: "பலத்த காற்று பயிர்களை சேதப்படுத்தலாம்.",
            rainfallRisk: "மழைக்கான வாய்ப்பு அதிகம். வயலின் நீர் வடிகால் வசதியை சரிபார்க்கவும்.",
            error: "வானிலை தகவல்களைப் பெற முடியவில்லை. மீண்டும் முயற்சிக்கவும்.",
            notFound: "இடம் கிடைக்கவில்லை. சரியான ஊர் அல்லது நகரத்தின் பெயரை உள்ளிடவும்.",
            demoNote: "வானிலை அடிப்படையிலான ஆபத்து எச்சரிக்கைகள் மதிப்பீடுகள் மட்டுமே.",
            degrees: "°C"
        },

        tcy: {
            loading: "ಹವಾಮಾನ ಮಾಹಿತಿ ಪಡೆಯೆರೆ ಆಪುಂಡು...",
            temperature: "ತಾಪಮಾನ",
            feelsLike: "ಅನುಭವದ ತಾಪಮಾನ",
            humidity: "ತೇವಾಂಶ",
            rainfall: "ಮಳೆ",
            wind: "ಗಾಳಿದ ವೇಗ",
            forecast: "ದಿನಾಂಕ",
            maximum: "ಗರಿಷ್ಠ ತಾಪಮಾನ",
            minimum: "ಕಡಿಮೆ ತಾಪಮಾನ",
            rainProbability: "ಮಳೆ ಬರ್ಪುನ ಸಾಧ್ಯತೆ",
            riskTitle: "ಕೃಷಿ ಅಪಾಯ ವಿಶ್ಲೇಷಣೆ",
            noRisk: "ಮುಖ್ಯ ಹವಾಮಾನ ಅಪಾಯ ಕಂಡುಬಂದಿಜಿ.",
            heavyRain: "ಭಾರಿ ಮಳೆ ಬೆಳೆಗ್ ತೊಂದರೆ ಆಪುಂಡು.",
            highTemperature: "ಜಾಸ್ತಿ ತಾಪಮಾನ ಬೆಳೆಗ್ ತೊಂದರೆ ಆಪುಂಡು.",
            lowTemperature: "ಕಡಿಮೆ ತಾಪಮಾನ ಸೂಕ್ಷ್ಮ ಬೆಳೆಗ್ ತೊಂದರೆ ಆಪುಂಡು.",
            strongWind: "ಜೋರಾದ ಗಾಳಿ ಬೆಳೆಗ್ ಹಾನಿ ಮಲ್ಪುಂಡು.",
            rainfallRisk: "ಮಳೆ ಸಾಧ್ಯತೆ ಜಾಸ್ತಿ. ಹೊಲದ ನೀರು ಹರಿಯುವ ವ್ಯವಸ್ಥೆ ಪರಿಶೀಲನೆ ಮಲ್ಪುಲೆ.",
            error: "ಹವಾಮಾನ ಮಾಹಿತಿ ಸಿಗಂದಿಜಿ. ಮತ್ತೆ ಪ್ರಯತ್ನ ಮಲ್ಪುಲೆ.",
            notFound: "ಸ್ಥಳ ಸಿಗಂದಿಜಿ. ಸರಿಯಾದ ಊರಿನ ಹೆಸರು ನಮೂದಿಸಾಲೆ.",
            demoNote: "ಹವಾಮಾನ ಅಪಾಯ ಸೂಚನೆ ಅಂದಾಜು ಮಾತ್ರ.",
            degrees: "°C"
        }
    };


    // Get selected language
    const language = localStorage.getItem("agriLanguage") || "en";

    const tr = weatherTranslations[language] || weatherTranslations.en;


    // ======================================
    // WEATHER CODE DESCRIPTIONS
    // ======================================

    function getWeatherDescription(code) {

        if (code === 0) return "Clear sky";

        if ([1, 2, 3].includes(code)) return "Partly cloudy";

        if ([45, 48].includes(code)) return "Foggy";

        if ([51, 53, 55].includes(code)) return "Drizzle";

        if ([61, 63, 65].includes(code)) return "Rain";

        if ([71, 73, 75].includes(code)) return "Snow";

        if ([80, 81, 82].includes(code)) return "Rain showers";

        if ([95, 96, 99].includes(code)) return "Thunderstorm";

        return "Weather information";
    }


    // ======================================
    // DISPLAY CURRENT WEATHER
    // ======================================

    function showCurrentWeather(data) {

        currentWeather.replaceChildren();

        const items = [
            [tr.temperature, data.temperature_2m + " °C"],
            [tr.feelsLike, data.apparent_temperature + " °C"],
            [tr.humidity, data.relative_humidity_2m + "%"],
            [tr.rainfall, data.precipitation + " mm"],
            [tr.wind, data.wind_speed_10m + " km/h"],
            ["Weather", getWeatherDescription(data.weather_code)]
        ];

        items.forEach(function (item) {

            const paragraph = document.createElement("p");

            paragraph.textContent = item[0] + ": " + item[1];

            currentWeather.appendChild(paragraph);

        });
    }


    // ======================================
    // DISPLAY 7-DAY FORECAST
    // ======================================

    function showForecast(data) {

        forecastWeather.replaceChildren();

        const dates = data.time;

        dates.forEach(function (date, index) {

            const card = document.createElement("div");

            card.className = "form-group";

            const heading = document.createElement("h3");

            heading.textContent = date;

            const details = document.createElement("p");

            details.textContent =
                tr.maximum + ": " +
                data.temperature_2m_max[index] + " °C";

            const minimum = document.createElement("p");

            minimum.textContent =
                tr.minimum + ": " +
                data.temperature_2m_min[index] + " °C";

            const rain = document.createElement("p");

            rain.textContent =
                tr.rainfall + ": " +
                data.precipitation_sum[index] + " mm";

            const probability = document.createElement("p");

            probability.textContent =
                tr.rainProbability + ": " +
                (data.precipitation_probability_max[index] ?? "N/A") + "%";

            card.appendChild(heading);
            card.appendChild(details);
            card.appendChild(minimum);
            card.appendChild(rain);
            card.appendChild(probability);

            forecastWeather.appendChild(card);

        });
    }


    // ======================================
    // FARMING RISK ANALYSIS
    // ======================================

    function analyzeRisks(current, daily) {

        weatherRisks.replaceChildren();

        const risks = [];

        daily.time.forEach(function (date, index) {

            const rainfall = daily.precipitation_sum[index] || 0;

            const rainProbability =
                daily.precipitation_probability_max[index] || 0;

            const maxTemperature =
                daily.temperature_2m_max[index];

            const minTemperature =
                daily.temperature_2m_min[index];

            if (rainfall >= 50) {
                risks.push({
                    date: date,
                    message: tr.heavyRain
                });
            }

            if (maxTemperature >= 35) {
                risks.push({
                    date: date,
                    message: tr.highTemperature
                });
            }

            if (minTemperature <= 12) {
                risks.push({
                    date: date,
                    message: tr.lowTemperature
                });
            }

            if (rainProbability >= 80) {
                risks.push({
                    date: date,
                    message: tr.rainfallRisk
                });
            }

        });


        if (current.wind_speed_10m >= 30) {

            risks.push({
                date: "Current weather",
                message: tr.strongWind
            });

        }


        if (risks.length === 0) {

            const paragraph = document.createElement("p");

            paragraph.textContent = "✅ " + tr.noRisk;

            weatherRisks.appendChild(paragraph);

        } else {

            risks.forEach(function (risk) {

                const paragraph = document.createElement("p");

                paragraph.textContent =
                    "⚠️ " + risk.date + ": " + risk.message;

                weatherRisks.appendChild(paragraph);

            });

        }


        const note = document.createElement("p");

        note.textContent = tr.demoNote;

        weatherRisks.appendChild(note);

    }


    // ======================================
    // GET WEATHER FROM BACKEND
    // ======================================

    weatherForm.addEventListener("submit", async function (event) {

        event.preventDefault();

        const location = locationInput.value.trim();

        if (!location) {
            return;
        }

        results.style.display = "block";

        currentWeather.textContent = tr.loading;

        forecastWeather.replaceChildren();

        weatherRisks.replaceChildren();


        try {

            const response = await fetch("/api/weather", {

                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify({
                    location: location
                })

            });


            const data = await response.json();


            if (!response.ok) {

                throw new Error(
                    data.error || tr.error
                );

            }


            // Display location
            const locationHeading = document.createElement("h3");

            locationHeading.textContent =
                data.location + ", " + data.country;

            currentWeather.replaceChildren(locationHeading);


            // Display weather
            showCurrentWeather(data.current);

            showForecast(data.daily);

            analyzeRisks(data.current, data.daily);


            results.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });


        } catch (error) {

            currentWeather.textContent =
                error.message === "Location not found."
                    ? tr.notFound
                    : error.message || tr.error;

            forecastWeather.replaceChildren();

            weatherRisks.replaceChildren();

        }

    });

});