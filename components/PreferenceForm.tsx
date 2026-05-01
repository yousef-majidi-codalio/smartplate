import React, { useState } from "react";
import { Card, CardBody, Checkbox, Button, Select, SelectItem } from "@heroui/react";

export default function PreferenceForm() {
  const [prefs, setPrefs] = useState({ vegan: false, vegetarian: false, glutenFree: false });
  const [selectedCuisine, setSelectedCuisine] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    onSavePreferences(prefs);
  };

  function onSavePreferences(data) {
    console.log("prefs saved", data);
  }

  return (
    <Card className="card">
      <CardBody>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="flex flex-col">
            <label className="text-[var(--color-text)] font-semibold">Dietary restrictions</label>
            <div className="flex gap-3 mt-2">
              <Checkbox checked={prefs.vegan} onCheckedChange={(v) => setPrefs({ ...prefs, vegan: !!v })} className="text-[var(--color-text)]">Vegan</Checkbox>
              <Checkbox checked={prefs.vegetarian} onCheckedChange={(v) => setPrefs({ ...prefs, vegetarian: !!v })} className="text-[var(--color-text)]">Vegetarian</Checkbox>
              <Checkbox checked={prefs.glutenFree} onCheckedChange={(v) => setPrefs({ ...prefs, glutenFree: !!v })} className="text-[var(--color-text)]">Gluten-free</Checkbox>
            </div>
          </div>

          <div>
            <label className="text-[var(--color-text)] font-semibold">Default cuisine</label>
            <Select selectedKeys={selectedCuisine ? [selectedCuisine] : []} onSelectionChange={(k) => setSelectedCuisine(Array.from(k)[0] || "")} classNames={{ trigger: "mt-2" }}>
              <SelectItem key="any">Any</SelectItem>
              <SelectItem key="italian">Italian</SelectItem>
              <SelectItem key="mexican">Mexican</SelectItem>
            </Select>
          </div>

          <div className="flex items-center gap-2 justify-end">
            <Button type="submit" className="btn-primary">Save preferences</Button>
          </div>
        </form>
      </CardBody>
    </Card>
  );
}
