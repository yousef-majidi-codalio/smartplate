import RecipeCard from "../components/RecipeCard";
import { CalendarDaysIcon, ShoppingBagIcon, SparklesIcon } from "@heroicons/react/24/outline";
import { Button, Card, CardBody, Image } from "@heroui/react";
import React from "react";

export default function Landing() {
  const sample = [
    { id: 1, title: 'Mediterranean Salad', description: 'Fresh & healthy', image: 'https://pixabay.com/get/g856b1e383f103767fe37c4283341a842a12c38452807c1c043867221af7390a77d47ebef1891cc2e321865789bff074a365aa0ad02d90f53ea4c5aa756f0fc1c_640.jpg' },
    { id: 2, title: 'Grilled Chicken', description: 'Protein-rich dinner', image: 'https://pixabay.com/get/g297df38bf3a6653c54e50c9f01d8ff1eb491ebf3536c2466e480f747f22814af33527d5c52f2722fe1a5f8a459288670725f545818f66d0f3e37bfa65459e8b4_640.jpg' },
    { id: 3, title: 'Veggie Stir Fry', description: 'Quick weeknight meal', image: 'https://pixabay.com/get/gb0015527a2bf87a2f360caabc04c1e1bea515195b12d9c056dce701813d89e0abb25dcdb86677f045ec009ae2a22e33e9f94eeab8db46efe04d097e40b06783f_640.jpg' }
  ];

  return (
    <div className="bg-[var(--color-background)] text-[var(--color-text)] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col gap-6">
        <section className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
            <div className="space-y-4">
              <h1 className="text-[var(--color-text)] text-2xl font-bold">Welcome to SmartPlate</h1>
              <p className="text-[var(--color-text)] text-sm">Plan meals, discover recipes, and generate grocery lists — all in one intelligent app.</p>
              <div className="flex gap-3">
                <Button className="btn-primary">Get started</Button>
                <Button className="btn-ghost">Learn more</Button>
              </div>
            </div>

            <div>
              <Card className="shadow-md">
                <CardBody className="p-0 overflow-hidden rounded-xl">
                  <Image src="https://pixabay.com/get/g7d0b731a959823dbce032fbdc73e271ae1655e15a1f3558e8d4fc02d8beefc6dfff436bf22a76b884ea0583eba602aa36f0ccbb9cde764beafc43a37eafc7b64_640.jpg" alt="Food" className="w-full h-56 object-cover" removeWrapper />
                </CardBody>
              </Card>
            </div>
          </div>
        </section>

        <section className="container">
          <h2 className="text-[var(--color-text)] text-lg font-semibold mb-4">How SmartPlate Helps You</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card className="card">
              <CardBody className="flex flex-col gap-2">
                <SparklesIcon className="w-7 h-7 text-[var(--color-primary)]" />
                <h3 className="text-[var(--color-text)] font-semibold">Personalized plans</h3>
                <p className="text-[var(--color-text)] text-sm">Customized weekly meal plans based on your tastes and goals.</p>
              </CardBody>
            </Card>

            <Card className="card">
              <CardBody className="flex flex-col gap-2">
                <CalendarDaysIcon className="w-7 h-7 text-[var(--color-primary)]" />
                <h3 className="text-[var(--color-text)] font-semibold">Smart scheduling</h3>
                <p className="text-[var(--color-text)] text-sm">Organize meals by day and sync with your calendar.</p>
              </CardBody>
            </Card>

            <Card className="card">
              <CardBody className="flex flex-col gap-2">
                <ShoppingBagIcon className="w-7 h-7 text-[var(--color-primary)]" />
                <h3 className="text-[var(--color-text)] font-semibold">Grocery automation</h3>
                <p className="text-[var(--color-text)] text-sm">Generate precise shopping lists from your meal plan.</p>
              </CardBody>
            </Card>
          </div>
        </section>

        <section className="container">
          <h2 className="text-[var(--color-text)] text-lg font-semibold mb-4">Recommended for you</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {sample.map((r) => (
              <RecipeCard key={r.id} recipe={r} />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
