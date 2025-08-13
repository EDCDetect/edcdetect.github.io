<script>
$(document).ready(function () {
    $('#resultTable').DataTable({
        "paging": true,
        "searching": true,
        "ordering": true,
    });
});

function normalizeIngredient(input) {
    // Remove spaces and hyphens, and convert to lowercase
    return input.replace(/\s+/g, '').replace(/-/g, '').toLowerCase();
}

function checkIngredients() {
    const ingredients = document.getElementById("ingredients").value;
    const harmfulIngredients = [
        { name: "Triclosan", concentration: "0.03% (body lotion only)", description: "Considered safe as a preservative at specified maximum concentrations in various personal care products. Not safe in body lotion at concentrations above 0.03%.", safenotsafe: "Safe at specified max conc.; not safe >0.03% in body lotion", reference: "<a href='https://ec.europa.eu/health/scientific_committees/consumer_safety_opinions/'>SCCS/1643/22</a>" },
        // ... (senarai bahan yang kau dah letak sebelum ni, aku tak buang)
    ];

    const tableBody = $("#resultTable tbody");
    tableBody.empty(); // Clear previous results

    if (normalizeIngredient(ingredients) === "phthalate" || normalizeIngredient(ingredients) === "paraben") {
        const messageRow = `<tr><td colspan="3">Please specify more details, such as the exact type of phthalate or paraben.</td></tr>`;
        tableBody.append(messageRow);
        return;
    }

    const ingredientList = ingredients.split(/\s*,\s*/).map(normalizeIngredient);
    const results = harmfulIngredients.filter(ingredient => ingredientList.includes(normalizeIngredient(ingredient.name)));

    if (results.length > 0) {
        results.forEach(result => {
            const row = `<tr>
                <td>${result.name}</td>
                <td>${result.concentration}</td>
                <td>${result.description}</td>
                <td>${result.safenotsafe}</td>
                <td>${result.reference}</td>
            </tr>`;
            tableBody.append(row);
        });
    } else {
        tableBody.append('<tr><td colspan="3">No harmful ingredients found!</td></tr>');
    }

    // Scroll to the result section
    document.getElementById("resultSection").scrollIntoView({ behavior: "smooth" });
}

// ===============================
// Hamburger menu toggle function
// ===============================
function toggleMenu() {
    document.querySelector(".nav-links").classList.toggle("active");
}
</script>