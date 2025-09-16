// ----------------- MEGA International Food Database -----------------
const foodDB = {
  "oatmeal": { calories: 68, protein: 2.4, carbs: 12, fat: 1.4 },
  "milk": { calories: 42, protein: 3.4, carbs: 5, fat: 1 },
  "boiled egg": { calories: 155, protein: 13, carbs: 1.1, fat: 11 },
  "bread": { calories: 265, protein: 9, carbs: 49, fat: 3.2 },
  "banana": { calories: 89, protein: 1.1, carbs: 23, fat: 0.3 },
  "rice": { calories: 130, protein: 2.7, carbs: 28, fat: 0.3 },
  "chapati": { calories: 104, protein: 3, carbs: 15, fat: 3 },
  "dal": { calories: 116, protein: 9, carbs: 20, fat: 0.4 },
  "chicken curry": { calories: 180, protein: 20, carbs: 5, fat: 8 },
  "paneer curry": { calories: 265, protein: 18, carbs: 6, fat: 21 },
  "vegetable sabzi": { calories: 80, protein: 2, carbs: 12, fat: 3 },
  "curd": { calories: 98, protein: 11, carbs: 3.4, fat: 4.3 },
  "grilled chicken": { calories: 165, protein: 31, carbs: 0, fat: 3.6 },
  "salad": { calories: 33, protein: 1, carbs: 7, fat: 0.3 },
  "nuts": { calories: 607, protein: 20, carbs: 21, fat: 54 },
  "popcorn": { calories: 387, protein: 13, carbs: 78, fat: 4.5 },
  "chocolate": { calories: 546, protein: 7.7, carbs: 61, fat: 31 }
};

// ----------------- Totals Object -----------------
let totals = { calories: 0, protein: 0, carbs: 0, fat: 0 };

// ----------------- Add Meal Function -----------------
function addMeal(food, qty) {
  const data = foodDB[food];
  if (!data) return;

  totals.calories += (data.calories * qty) / 100;
  totals.protein  += (data.protein * qty) / 100;
  totals.carbs    += (data.carbs * qty) / 100;
  totals.fat      += (data.fat * qty) / 100;
}

// ----------------- Update Summary -----------------
function updateSummary() {
  document.querySelector("#summary").innerHTML = `
    <h2>Daily Nutrition Summary</h2>
    <p><b>Total Calories:</b> ${totals.calories.toFixed(1)} kcal</p>
    <p><b>Protein:</b> ${totals.protein.toFixed(1)} g</p>
    <p><b>Carbs:</b> ${totals.carbs.toFixed(1)} g</p>
    <p><b>Fat:</b> ${totals.fat.toFixed(1)} g</p>
  `;
}

// ----------------- Form Handler -----------------
if (document.querySelector(".meal-form")) {
  document.querySelector(".meal-form").addEventListener("submit", function (e) {
    e.preventDefault();

    totals = { calories: 0, protein: 0, carbs: 0, fat: 0 };
    let warnings = [];
    let inputs = document.querySelectorAll(".meal-item");

    inputs.forEach(item => {
      let foodInput = item.querySelector("input[type='text']");
      let qtyInput  = item.querySelector("input[type='number']");

      let food = (foodInput.value || "").toLowerCase().trim();
      let qty  = parseInt(qtyInput.value) || 0;

      if (!food || qty <= 0) return; // skip empty fields

      if (foodDB[food]) {
        addMeal(food, qty);
      } else {
        warnings.push(food);
      }
    });

    // ✅ Show result immediately
    updateSummary();

    // ✅ Show warnings if any unknown foods were entered
    document.querySelector("#warnings").innerHTML =
      warnings.length > 0
        ? `⚠️ Not found in database: ${warnings.join(", ")}`
        : "";
  });
}
