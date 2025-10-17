import React, { useState } from "react";

const Card = ({ title, right, children }) => (
  <div className="rounded-2xl shadow p-4 bg-white border border-gray-100">
    <div className="flex items-center justify-between mb-3">
      <h3 className="font-semibold text-lg">{title}</h3>
      {right}
    </div>
    {children}
  </div>
);

const SmallBadge = ({ text }) => (
  <span className="text-[11px] px-2 py-1 rounded-full bg-gray-100 border text-gray-700">{text}</span>
);

export default function App() {
  const [who, setWho] = useState("me");

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <div className="max-w-6xl mx-auto p-4 md:p-8 space-y-6">
        {/* Header */}
        <header className="flex flex-wrap gap-3 items-center justify-between">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold">Recomp Planner</h1>
            <p className="text-sm text-gray-600">
              InBody → Macros → Recipes → Meal Plan → Shopping List
            </p>
          </div>

          <div className="inline-flex rounded-2xl border border-gray-200 overflow-hidden">
            {["me", "mom"].map((key) => (
              <button
                key={key}
                onClick={() => setWho(key)}
                className={
                  "px-4 py-2 text-sm " +
                  (who === key ? "bg-gray-900 text-white" : "bg-white hover:bg-gray-100")
                }
              >
                {key === "me" ? "Me" : "Mom"}
              </button>
            ))}
          </div>
        </header>

        {/* Row 1 */}
        <div className="grid md:grid-cols-3 gap-6">
          <Card title="InBody Scan">
            <div className="space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <label className="text-sm">
                  Date
                  <input type="date" className="w-full mt-1 px-3 py-2 rounded-xl border" />
                </label>
                <label className="text-sm">
                  Weight (lb)
                  <input type="number" className="w-full mt-1 px-3 py-2 rounded-xl border" />
                </label>
                <label className="text-sm">
                  Body Fat %
                  <input type="number" className="w-full mt-1 px-3 py-2 rounded-xl border" />
                </label>
                <label className="text-sm">
                  Skeletal Muscle (lb)
                  <input type="number" className="w-full mt-1 px-3 py-2 rounded-xl border" />
                </label>
              </div>
              <textarea placeholder="Notes (optional)" className="w-full px-3 py-2 rounded-xl border" />
              <button className="w-full bg-gray-900 text-white rounded-xl py-2">Save Scan</button>
            </div>
          </Card>

          <Card title="Calories & Macros" right={<SmallBadge text="Katch-McArdle" />}>
            <div className="grid grid-cols-2 gap-3 text-sm">
              <Info title="LBM" value="—" />
              <Info title="BMR (Katch)" value="— kcal" />
              <Info title="TDEE" value="— kcal" />
              <Info title="Target Calories" value="— kcal" />
            </div>
            <div className="mt-3 overflow-hidden rounded-xl border">
              <table className="w-full text-sm">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="text-left p-2">Macro</th>
                    <th className="text-right p-2">Grams</th>
                    <th className="text-right p-2">Calories</th>
                    <th className="text-right p-2">% Cals</th>
                  </tr>
                </thead>
                <tbody>
                  {["Protein", "Carbs", "Fat"].map((k) => (
                    <tr key={k} className="border-t">
                      <td className="p-2">{k}</td>
                      <td className="p-2 text-right">—</td>
                      <td className="p-2 text-right">—</td>
                      <td className="p-2 text-right">—</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-xs text-gray-500 mt-2">
              Defaults: protein ~0.9 g/lb LBM, fat ~0.35 g/lb LBM, carbs are the remainder.
            </p>
          </Card>

          <Card title="Daily Meal Plan">
            <div className="space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <label className="text-sm">
                  Day
                  <input type="date" className="w-full mt-1 px-3 py-2 rounded-xl border" />
                </label>
                <div className="p-3 rounded-xl bg-gray-50 border text-sm space-y-1">
                  <div className="flex items-center justify-between">
                    <span>Planned total</span>
                    <span className="font-medium">0 kcal • 0P 0C 0F</span>
                  </div>
                  <div className="text-[11px] text-gray-600">
                    Today so far: Calories 0 / Carbs 0 g (0%) / Protein 0 g (0%) / Fat 0 g (0%)
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-4 gap-2 items-end">
                <select className="px-3 py-2 rounded-xl border"><option>Select recipe…</option></select>
                <label className="text-sm">
                  Servings
                  <input type="number" className="w-full mt-1 px-3 py-2 rounded-xl border" />
                </label>
                <label className="text-sm">
                  Meal
                  <select className="w-full mt-1 px-3 py-2 rounded-xl border">
                    <option>Breakfast</option>
                    <option>Lunch</option>
                    <option>Dinner</option>
                    <option>Snack</option>
                  </select>
                </label>
                <button className="w-full bg-gray-900 text-white rounded-xl py-2">Add</button>
              </div>

              <div className="border rounded-xl overflow-hidden">
                <table className="w-full text-sm">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="text-left p-2">Recipe</th>
                      <th className="text-right p-2">Servings</th>
                      <th className="text-left p-2">Meal</th>
                      <th className="text-right p-2">kcal</th>
                      <th className="text-right p-2">P</th>
                      <th className="text-right p-2">C</th>
                      <th className="text-right p-2">F</th>
                      <th className="p-2"></th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr><td className="p-2 text-gray-500" colSpan={8}>No meals added yet.</td></tr>
                  </tbody>
                </table>
              </div>
            </div>
          </Card>
        </div>

        {/* Row 2 */}
        <div className="grid md:grid-cols-2 gap-6">
          <Card title="Recipe Builder" right={<SmallBadge text="Nutritionix" />}>
            <div className="space-y-3 text-sm">
              <div className="grid grid-cols-3 gap-3">
                <input className="col-span-2 px-3 py-2 rounded-xl border" placeholder="Recipe title" />
                <label className="text-sm">Servings
                  <input type="number" className="w-full mt-1 px-3 py-2 rounded-xl border" />
                </label>
              </div>
              <div className="border rounded-xl overflow-hidden">
                <table className="w-full text-sm">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="text-left p-2">Item</th>
                      <th className="text-right p-2">Qty</th>
                      <th className="text-left p-2">Unit</th>
                      <th className="text-right p-2">g per cup</th>
                      <th className="text-right p-2">g</th>
                      <th className="text-right p-2">kcal</th>
                      <th className="text-right p-2">P</th>
                      <th className="text-right p-2">C</th>
                      <th className="text-right p-2">F</th>
                      <th className="text-left p-2">Scale</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr><td className="p-2 text-gray-500" colSpan={10}>Add ingredients…</td></tr>
                  </tbody>
                </table>
              </div>
              <div className="grid md:grid-cols-3 gap-3 items-end">
                <div className="md:col-span-2">
                  <label className="text-sm">Nutritionix quick search
                    <div className="flex gap-2 mt-1">
                      <input placeholder="e.g., 1 cup cottage cheese" className="flex-1 px-3 py-2 rounded-xl border" />
                      <button className="px-3 py-2 rounded-xl border bg-white">Search</button>
                    </div>
                  </label>
                </div>
                <button className="w-full bg-gray-900 text-white rounded-xl py-2">Save Recipe</button>
              </div>
            </div>
          </Card>

          <Card title="Your Recipes">
            <div className="p-3 rounded-xl border bg-gray-50 text-sm text-gray-600">
              Saved recipes will appear here.
            </div>
          </Card>
        </div>

        {/* Shopping list */}
        <Card title="Shopping List (Week)">
          <div className="overflow-hidden rounded-xl border">
            <table className="w-full text-sm">
              <thead className="bg-gray-50">
                <tr>
                  <th className="text-left p-2">Ingredient</th>
                  <th className="text-right p-2">Total (g)</th>
                  <th className="text-right p-2">Approx (oz)</th>
                </tr>
              </thead>
              <tbody>
                <tr><td className="p-2 text-gray-500" colSpan={3}>No items yet. Add meals to your week.</td></tr>
              </tbody>
            </table>
          </div>
        </Card>

        <footer className="text-xs text-gray-500 pt-2">
          <p>Tip: add Nutritionix keys to enable search; without them, UI still works.</p>
        </footer>
      </div>
    </div>
  );
}

function Info({ title, value }) {
  return (
    <div className="p-3 rounded-xl bg-gray-50 border">
      <div className="text-[11px] uppercase tracking-wide text-gray-500">{title}</div>
      <div className="font-semibold">{value}</div>
    </div>
  );
}
