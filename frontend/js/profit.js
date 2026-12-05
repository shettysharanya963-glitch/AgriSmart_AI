// ==========================================
// AGRISMART AI - PROFIT ESTIMATOR
// ==========================================

document.addEventListener("DOMContentLoaded", function () {

    const form = document.getElementById("profitForm");

    const cropInput = document.getElementById("crop");
    const landInput = document.getElementById("landSize");
    const productionInput = document.getElementById("production");
    const priceInput = document.getElementById("price");
    const costInput = document.getElementById("cost");

    const results = document.getElementById("profitResults");
    const output = document.getElementById("profitOutput");

    if (
        !form ||
        !cropInput ||
        !landInput ||
        !productionInput ||
        !priceInput ||
        !costInput ||
        !results ||
        !output
    ) {
        console.error("Profit estimator elements not found.");
        return;
    }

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
        const production = parseFloat(productionInput.value);
        const price = parseFloat(priceInput.value);
        const cost = parseFloat(costInput.value);

        if (!crop) {
            alert("Please select a crop.");
            return;
        }

        if (
            !Number.isFinite(land) || land <= 0 ||
            !Number.isFinite(production) || production < 0 ||
            !Number.isFinite(price) || price < 0 ||
            !Number.isFinite(cost) || cost < 0
        ) {
            alert("Please enter valid farming details.");
            return;
        }

        // Calculate income
        const income = production * price;

        // Calculate profit or loss
        const profit = income - cost;

        // Calculate profit per acre
        const profitPerAcre = profit / land;

        let resultTitle;
        let resultMessage;

        if (profit > 0) {

            resultTitle = "Estimated Profit";
            resultMessage = "Your estimated farming activity shows a profit.";

        } else if (profit < 0) {

            resultTitle = "Estimated Loss";
            resultMessage = "Your estimated farming activity shows a loss.";

        } else {

            resultTitle = "Break-even";
            resultMessage = "Your estimated income equals your farming cost.";

        }

        output.innerHTML = `

            <div class="cost-result-card">

                <h3>Farming Profit Analysis</h3>

                <p>
                    <strong>Selected Crop:</strong>
                    ${crop}
                </p>

                <p>
                    <strong>Land Area:</strong>
                    ${land} Acres
                </p>

                <p>
                    <strong>Expected Production:</strong>
                    ${production} Quintals
                </p>

                <p>
                    <strong>Selling Price:</strong>
                    ${formatMoney(price)} per Quintal
                </p>

                <hr>

                <h3>Financial Breakdown</h3>

                <p>
                    <strong>Expected Income:</strong>
                    ${formatMoney(income)}
                </p>

                <p>
                    <strong>Total Farming Cost:</strong>
                    ${formatMoney(cost)}
                </p>

                <hr>

                <h2 class="total-cost">
                    ${resultTitle}: ${formatMoney(profit)}
                </h2>

                <p>
                    <strong>Profit/Loss per Acre:</strong>
                    ${formatMoney(profitPerAcre)}
                </p>

                <p>${resultMessage}</p>

            </div>

        `;

        results.style.display = "block";

        results.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

    });

    console.log("Profit estimator loaded successfully.");

});