import React from "react";
import { Link } from "react-router-dom";
import { Footer } from "@heroui/react";

export default function AppFooter() {
  return (
    <Footer className="backdrop-blur-md bg-[var(--color-background)]/80 text-[var(--color-text)] border-t border-[var(--color-border)] mt-6 py-6 px-4 rounded-t-2xl">
      <div className="container grid grid-cols-1 md:grid-cols-3 gap-6">
        <div>
          <h4 className="text-[var(--color-text)] font-semibold">SmartPlate</h4>
          <p className="text-[var(--color-text)] text-sm">Plan smarter meals and grocery lists.</p>
        </div>
        <div>
          <h5 className="text-[var(--color-text)] font-semibold">Links</h5>
          <ul className="space-y-2 mt-2">
            <li><Link to="/recipes" className="text-[var(--color-text)] text-sm hover:text-[var(--color-primary)]">Recipes</Link></li>
            <li><Link to="/meal-planner" className="text-[var(--color-text)] text-sm hover:text-[var(--color-primary)]">Meal Planner</Link></li>
          </ul>
        </div>
        <div>
          <h5 className="text-[var(--color-text)] font-semibold">Contact</h5>
          <p className="text-[var(--color-text)] text-sm mt-2">support@smartplate.app</p>
        </div>
      </div>
    </Footer>
  );
}
