const APP_ID  = import.meta.env.VITE_NX_APP_ID;
const API_KEY = import.meta.env.VITE_NX_API_KEY;

function mustCreds() {
  if (!APP_ID || !API_KEY) throw new Error("Missing Nutritionix API credentials (.env)");
}

export async function instantSearch(query) {
  mustCreds();
  const res = await fetch(
    "https://trackapi.nutritionix.com/v2/search/instant?query=" + encodeURIComponent(query),
    { headers: { "x-app-id": APP_ID, "x-app-key": API_KEY } }
  );
  if (!res.ok) throw new Error("Nutritionix search failed");
  return res.json(); // { common:[], branded:[] }
}

/** Free-form nutrition parse, e.g., "1 cup cottage cheese" */
export async function nutrientsByName(query) {
  mustCreds();
  const res = await fetch("https://trackapi.nutritionix.com/v2/natural/nutrients", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-app-id": APP_ID,
      "x-app-key": API_KEY,
    },
    body: JSON.stringify({ query }),
  });
  if (!res.ok) throw new Error("Nutritionix nutrients failed");
  return res.json(); // { foods: [{ serving_qty, serving_unit, serving_weight_grams, nf_calories, nf_protein, nf_total_carbohydrate, nf_total_fat, food_name, ...}] }
}
