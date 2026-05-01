import MealPlanCard from "../components/MealPlanCard";
import { Button, Card, CardBody } from "@heroui/react";
import React from "react";

export default function Mealplanner() {
  const plans = [
    { id: 1, title: 'This Week', summary: 'Balanced meals for the week' },
    { id: 2, title: 'Low Carb', summary: 'Lower carbs, more protein' },
    { id: 3, title: 'Vegetarian', summary: 'Plant-forward plan' }
  ];

  const preview = [ { id:1, name:'Tomatoes', qty:'4' }, { id:2, name:'Chicken Breast', qty:'2 lbs' } ];

  return (
    <div className="bg-[var(--color-background)] text-[var(--color-text)] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col gap-6">
        <section className="container">
          <Card className="card">
            <CardBody className="flex items-center justify-between">
              <h3 className="text-[var(--color-text)] font-semibold">Weekly Meal Plan</h3>
              <div className="flex items-center gap-2">
                <Button className="btn-ghost" onClick={() => {}}>Regenerate</Button>
                <Button className="btn-ghost" onClick={() => {}}>Share</Button>
              </div>
            </CardBody>
          </Card>
        </section>

        <section className="container grid grid-cols-1 md:grid-cols-3 gap-4">
          {plans.map((p) => (
            <MealPlanCard key={p.id} plan={p} />
          ))}
        </section>

        <section className="container">
          <h4 className="text-[var(--color-text)] font-semibold mb-3">Shopping Preview</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {preview.map((it) => (
              <div key={it.id} className="p-3 bg-[var(--color-surface)] rounded-md text-[var(--color-text)]">{it.name} — {it.qty}</div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
