// ==========================================
// AGRISMART AI - COST ESTIMATOR
// ==========================================

document.addEventListener("DOMContentLoaded", function () {

    const form = document.getElementById("costForm");
    const cropInput = document.getElementById("crop");
    const landInput = document.getElementById("land_size");
    const results = document.getElementById("costResults");
    const output = document.getElementById("costOutput");

    if (!form || !cropInput || !landInput || !results || !output) {
        console.error("Cost estimator elements not found.");
        return;
    }

    // Illustrative estimated costs per acre
    const cropCosts = {

        rice: {
            seeds: 1800,
            land: 3500,
            fertilizer: 3000,
            labour: 6000,
            irrigation: 2500,
            pest: 1200,
            other: 1000
        },

        ragi: {
            seeds: 1200,
            land: 2500,
            fertilizer: 2200,
            labour: 4500,
            irrigation: 1000,
            pest: 900,
            other: 800
        },

        groundnut: {
            seeds: 3500,
            land: 3000,
            fertilizer: 2800,
            labour: 5000,
            irrigation: 1200,
            pest: 1400,
            other: 1000
        },

        maize: {
            seeds: 2200,
            land: 2800,
            fertilizer: 3000,
            labour: 4500,
            irrigation: 1800,
            pest: 1200,
            other: 900
        },

        pulses: {
            seeds: 1800,
            land: 2500,
            fertilizer: 1800,
            labour: 4000,
            irrigation: 800,
            pest: 900,
            other: 700
        }
    };

    function formatMoney(amount) {
        return new Intl.NumberFormat("en-IN", {
            style: "currency",
            currency: "INR",
            maximumFractionDigits: 0
        }).format(amount);
    }

    form.addEventListener("submit", function (event) {

        event.preventDefault();

        const crop = cropInput.value;
        const land = parseFloat(landInput.value);

        if (!cropCosts[crop]) {
            alert("Please select a valid crop.");
            return;
        }

        if (!Number.isFinite(land) || land <= 0) {
            alert("Please enter a valid land area.");
            return;
        }

        const expenses = cropCosts[crop];

        const labels = {
            seeds: "Seeds",
            land: "Land Preparation",
            fertilizer: "Fertilizers",
            labour: "Labour",
            irrigation: "Irrigation",
            pest: "Pest Management",
            other: "Other Expenses"
        };

        let total = 0;
        let breakdown = "";

        for (const key in expenses) {

            const amount = expenses[key] * land;

            total += amount;

            breakdown += `
                <p>
                    <strong>${labels[key]}:</strong>
                    ${formatMoney(amount)}
                </p>
            `;
        }

        output.innerHTML = `
            <div class="cost-result-card">

                <h3>Estimated Farming Cost</h3>

                <p><strong>Selected Crop:</strong> ${crop.toUpperCase()}</p>

                <p><strong>Land Area:</strong> ${land} Acres</p>

                <hr>

                <h3>Expense Breakdown</h3>

                ${breakdown}

                <hr>

                <h2 class="total-cost">
                    Total Estimated Cost: ${formatMoney(total)}
                </h2>

                <p>
                    These are illustrative sample estimates.
                    Actual expenses may vary.
                </p>

            </div>
        `;

        results.style.display = "block";

        results.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

    });

    console.log("Cost estimator loaded successfully.");

});