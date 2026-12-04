// ======================================
// AGRISMART AI - MULTILINGUAL COST ESTIMATOR
// ======================================

document.addEventListener("DOMContentLoaded", function () {

    const costForm = document.getElementById("costForm");

    if (!costForm) return;

    const cropSelect = document.getElementById("crop");
    const landInput = document.getElementById("land_size");
    const resultSection = document.getElementById("costResults");
    const output = document.getElementById("costOutput");

    // Get selected language
    function t(key) {
        return getTranslation(key);
    }

    // Translate the existing page
    function translateCostPage() {

        document.querySelector(".topbar h2").textContent =
            t("enter_farm_details");

        document.querySelector(".welcome-section h1").textContent =
            t("estimated_expenses");

        document.querySelector(".welcome-section p").textContent =
            t("cost_note");

        document.querySelector(".form-card h2").textContent =
            t("enter_farm_details");

        document.querySelector('label[for="crop"]').textContent =
            t("select_crop");

        document.querySelector('label[for="land_size"]').textContent =
            t("land_size");

        document.querySelector(".primary-button").textContent =
            t("calculate_cost");

        document.querySelector("#costResults h2").textContent =
            t("estimated_expenses");

        const options = {
            rice: "rice",
            ragi: "ragi",
            groundnut: "groundnut",
            maize: "maize",
            pulses: "pulses"
        };

        cropSelect.options[0].textContent = t("choose_crop");

        Object.keys(options).forEach(function (value) {
            const option = cropSelect.querySelector(
                `option[value="${value}"]`
            );

            if (option) {
                option.textContent = t(options[value]);
            }
        });
    }

    translateCostPage();

    // Demo farming expenses per acre in INR
    const cropCosts = {

        rice: {
            name: "Rice",
            seeds: 1800,
            landPreparation: 3500,
            fertilizers: 3000,
            labour: 6000,
            irrigation: 2500,
            pestManagement: 1200,
            other: 1000
        },

        ragi: {
            name: "Ragi",
            seeds: 1200,
            landPreparation: 2500,
            fertilizers: 2200,
            labour: 4500,
            irrigation: 1000,
            pestManagement: 900,
            other: 800
        },

        groundnut: {
            name: "Groundnut",
            seeds: 3500,
            landPreparation: 3000,
            fertilizers: 2800,
            labour: 5000,
            irrigation: 1200,
            pestManagement: 1400,
            other: 1000
        },

        maize: {
            name: "Maize",
            seeds: 2200,
            landPreparation: 2800,
            fertilizers: 3000,
            labour: 4500,
            irrigation: 1800,
            pestManagement: 1200,
            other: 900
        },

        pulses: {
            name: "Pulses",
            seeds: 1800,
            landPreparation: 2500,
            fertilizers: 1800,
            labour: 4000,
            irrigation: 800,
            pestManagement: 900,
            other: 700
        }
    };

    // Format money in Indian Rupees
    function formatMoney(amount) {
        return new Intl.NumberFormat("en-IN", {
            style: "currency",
            currency: "INR",
            maximumFractionDigits: 0
        }).format(amount);
    }

    // Calculate farming costs
    costForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const crop = cropSelect.value;
        const landSize = parseFloat(landInput.value);

        if (
            !crop ||
            !Number.isFinite(landSize) ||
            landSize <= 0
        ) {
            output.textContent = t("invalid_details");
            resultSection.style.display = "block";
            return;
        }

        const selectedCrop = cropCosts[crop];

        if (!selectedCrop) {
            output.textContent = t("invalid_details");
            resultSection.style.display = "block";
            return;
        }

        // Calculate total cost per acre
        const costPerAcre =
            selectedCrop.seeds +
            selectedCrop.landPreparation +
            selectedCrop.fertilizers +
            selectedCrop.labour +
            selectedCrop.irrigation +
            selectedCrop.pestManagement +
            selectedCrop.other;

        // Calculate total cost for selected land size
        const totalCost = costPerAcre * landSize;

        // Clear previous results
        output.replaceChildren();

        // Crop heading
        const heading = document.createElement("h3");
        heading.textContent = t(crop);
        output.appendChild(heading);

        // Land details
        const details = document.createElement("p");

        details.textContent =
            t("land_size") + ": " + landSize + " acres";

        output.appendChild(details);

        // Breakdown heading
        const breakdownHeading = document.createElement("h3");

        breakdownHeading.textContent = t("cost_breakdown");

        output.appendChild(breakdownHeading);

        // Expense list
        const costList = document.createElement("ul");

        const expenses = [
            ["seeds", selectedCrop.seeds],
            ["land_preparation", selectedCrop.landPreparation],
            ["fertilizers", selectedCrop.fertilizers],
            ["labour", selectedCrop.labour],
            ["irrigation", selectedCrop.irrigation],
            ["pest_management", selectedCrop.pestManagement],
            ["other_expenses", selectedCrop.other]
        ];

        expenses.forEach(function (expense) {

            const item = document.createElement("li");

            item.textContent =
                t(expense[0]) + ": " +
                formatMoney(expense[1] * landSize);

            costList.appendChild(item);
        });

        output.appendChild(costList);

        // Cost per acre
        const perAcre = document.createElement("p");

        perAcre.textContent =
            t("cost_per_acre") + ": " +
            formatMoney(costPerAcre);

        output.appendChild(perAcre);

        // Total cost
        const total = document.createElement("h2");

        total.textContent =
            t("total_cost") + ": " +
            formatMoney(totalCost);

        output.appendChild(total);

        // Demonstration note
        const note = document.createElement("p");

        note.textContent = t("cost_note");

        output.appendChild(note);

        // Show results
        resultSection.style.display = "block";

        resultSection.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

    });

});