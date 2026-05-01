import RecipeCard from "../components/RecipeCard";
import { Card, CardBody } from "@heroui/react";
import React from "react";

export default function Recipes() {
  const items = [
    { id: 1, title: 'Pasta', description: 'Comfort food', image: 'https://pixabay.com/get/g7d0b731a959823dbce032fbdc73e271ae1655e15a1f3558e8d4fc02d8beefc6dfff436bf22a76b884ea0583eba602aa36f0ccbb9cde764beafc43a37eafc7b64_640.jpg' },
    { id: 2, title: 'Bowl', description: 'Healthy bowl', image: 'https://pixabay.com/get/g5b9272fec9a6ad1adf63caf8ce0f809d8ab9e7d0cf000f8ea2789cf235aef9d4652b787e92c22eb1a0a9259798b737344ec35a16ab7632f0a7b2811ec9898376_640.jpg' },
    { id: 3, title: 'Soup', description: 'Warm soup', image: 'https://pixabay.com/get/g882f8d8fd4548d6a06f3284827bcc4bc1c5d07a1f08c679d2df6be81fc8546114a08083aae21043a289384bb27d25b9ca4b943e212e4ee61d2d1141250f3e2a7_640.jpg' }
  ];

  return (
    <div className="bg-[var(--color-background)] text-[var(--color-text)] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col gap-6">
        <section className="container">
          <Card className="card">
            <CardBody className="flex items-center gap-4">
              <div className="flex-1">
                <h3 className="text-[var(--color-text)] font-semibold">Discover Recipes</h3>
                <p className="text-[var(--color-text)] text-sm">Search and filter thousands of recipes.</p>
              </div>
            </CardBody>
          </Card>
        </section>

        <section className="container">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {items.map((it) => (
              <RecipeCard key={it.id} recipe={it} />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
