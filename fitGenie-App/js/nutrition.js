// Mock Database of common foods per 100g
const foodDatabase = {
    "apple": { calories: 52, protein: 0.3, carbs: 14, fats: 0.2 },
    "chicken breast": { calories: 165, protein: 31, carbs: 0, fats: 3.6 },
    "banana": { calories: 89, protein: 1.1, carbs: 23, fats: 0.3 },
    "rice": { calories: 130, protein: 2.7, carbs: 28, fats: 0.3 },
    "egg": { calories: 155, protein: 13, carbs: 1.1, fats: 11 },
    "almonds": { calories: 579, protein: 21, carbs: 22, fats: 50 },
    "oats": { calories: 389, protein: 17, carbs: 66, fats: 6.9 },
    "salmon": { calories: 208, protein: 20, carbs: 0, fats: 13 },
    "avocado": { calories: 160, protein: 2, carbs: 9, fats: 15 },
    "broccoli": { calories: 34, protein: 2.8, carbs: 6.6, fats: 0.4 },
    "sweet potato": { calories: 86, protein: 1.6, carbs: 20, fats: 0.1 }
};

function detectNutrition() {
    const searchInput = document.getElementById("foodSearch").value.trim().toLowerCase();
    const errorMsg = document.getElementById("errorMsg");
    const resultCard = document.getElementById("nutritionResult");

    // Reset styles
    errorMsg.style.display = "none";
    resultCard.style.display = "none";

    if (!searchInput) return;

    // Search for matches
    let matchedFood = null;
    let foodKeyName = "";

    // Simple partial matching
    for (const [key, value] of Object.entries(foodDatabase)) {
        if (key.includes(searchInput) || searchInput.includes(key)) {
            matchedFood = value;
            foodKeyName = key;
            break;
        }
    }

    if (matchedFood) {
        // Populate results
        document.getElementById("foodName").innerText = `${foodKeyName} (per 100g)`;
        document.getElementById("caloriesValue").innerText = matchedFood.calories;
        document.getElementById("proteinValue").innerText = `${matchedFood.protein}g`;
        document.getElementById("carbsValue").innerText = `${matchedFood.carbs}g`;
        document.getElementById("fatsValue").innerText = `${matchedFood.fats}g`;

        // Show card
        resultCard.style.display = "block";
    } else {
        // Show error
        errorMsg.innerText = `Could not find "${searchInput}". Try something like "Apple" or "Chicken Breast".`;
        errorMsg.style.display = "block";
    }
}
