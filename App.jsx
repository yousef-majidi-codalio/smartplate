
import "./styles.css";
import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { HeroUIProvider } from "@heroui/react";
import Layout from "./components/Layout";
import Landing from "./pages/Landing";
import Mealplanner from "./pages/Mealplanner";
import Recipes from "./pages/Recipes";
import Recipesbrowse from "./pages/Recipesbrowse";
import Recipessaved from "./pages/Recipessaved";
import Recipedetail from "./pages/Recipedetail";
import Profile from "./pages/Profile";
import Profilepreferencesdietary from "./pages/Profilepreferencesdietary";
import Profilesettings from "./pages/Profilesettings";
import Shoppinglist from "./pages/Shoppinglist";

function App() {
  return (
    <HeroUIProvider>
      <BrowserRouter>
        <Layout>
          <Routes>
                  <Route path="/" element={<Landing />} />
      <Route path="/meal-planner" element={<Mealplanner />} />
      <Route path="/recipes" element={<Recipes />} />
      <Route path="/recipes/browse" element={<Recipesbrowse />} />
      <Route path="/recipes/saved" element={<Recipessaved />} />
      <Route path="/recipes/detail/:id" element={<Recipedetail />} />
      <Route path="/profile" element={<Profile />} />
      <Route path="/profile/preferences/dietary" element={<Profilepreferencesdietary />} />
      <Route path="/profile/settings" element={<Profilesettings />} />
      <Route path="/shopping-list" element={<Shoppinglist />} />
          </Routes>
        </Layout>
      </BrowserRouter>
    </HeroUIProvider>
  );
}

export default App;
