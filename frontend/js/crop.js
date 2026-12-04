// ======================================
// AGRISMART AI - MULTILINGUAL CROP PLANNING
// ======================================

document.addEventListener("DOMContentLoaded", function () {

    const cropForm = document.getElementById("cropForm");

    if (!cropForm) return;

    cropForm.addEventListener("submit", async function (event) {

        event.preventDefault();

        const location = document.getElementById("location").value.trim();
        const soil = document.getElementById("soil").value;
        const season = document.getElementById("season").value;
        const landSize = document.getElementById("land_size").value;
        const water = document.getElementById("water").value;

        const resultSection = document.getElementById("cropResults");
        const output = document.getElementById("cropOutput");

        const language = localStorage.getItem("agriLanguage") || "en";

        resultSection.style.display = "block";
        output.textContent = getTranslation("analyzing");

        try {

            const response = await fetch("/api/recommend-crops", {

                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify({
                    location: location,
                    soil: soil,
                    season: season,
                    land_size: landSize,
                    water: water,
                    language: language
                })

            });

            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.error || "Unable to get recommendations.");
            }

            output.replaceChildren();

            const heading = document.createElement("h3");
            heading.textContent = getTranslation("recommended_crops");
            output.appendChild(heading);

            const cropList = document.createElement("ul");

            result.recommended_crops.forEach(function (crop) {

                const item = document.createElement("li");
                item.textContent = crop;
                cropList.appendChild(item);

            });

            output.appendChild(cropList);

            const details = document.createElement("p");

            details.textContent =
                getTranslation("farm_location") + ": " + result.location +
                " | " + getTranslation("land_size") + ": " +
                result.land_size_acres;

            output.appendChild(details);

            const note = document.createElement("p");

            note.textContent =
                result.note || getTranslation("recommendation_note");

            output.appendChild(note);

        }

        catch (error) {

            output.textContent = error.message;

        }

    });

});