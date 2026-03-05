import { createContext, useState, useEffect } from "react";
import type { ReactNode } from "react";
import type { Recipe } from "../types/recipe.ts";

interface RecipeContextType {
  recipes: Recipe[];
  favorites: number[];
  addRecipe: (recipe: Recipe) => void;
  deleteRecipe: (id: number) => void;
  updateRecipe: (updatedRecipe: Recipe) => void;
  toggleFavorite: (id: number) => void;
}

export const RecipeContext = createContext<RecipeContextType | null>(null);

export function RecipeProvider({ children }: { children: ReactNode }) {
  const [recipes, setRecipes] = useState<Recipe[]>(() => {
    const storedRecipes = localStorage.getItem("recipes");
    return storedRecipes ? JSON.parse(storedRecipes) : [];

  });
  const [favorites, setFavorites] = useState<number[]>(() => {
    const storedFavorites = localStorage.getItem("favorites");
    return storedFavorites ? JSON.parse(storedFavorites) : [];
    });

  // RECIPE
  useEffect(() => {
    localStorage.setItem("recipes", JSON.stringify(recipes));
  }, [recipes]);

  // FAVORITES 
  useEffect(() => {
    localStorage.setItem("favorites", JSON.stringify(favorites));
  }, [favorites]);

  const addRecipe = (recipe: Recipe) => {
    setRecipes((prev) => [...prev, recipe]);
  };

  const deleteRecipe = (id: number) => {
    setRecipes((prev) => prev.filter((recipe) => recipe.id !== id));
  };
  
  const updateRecipe = (updatedRecipe: Recipe) => {
  setRecipes((prev) =>
    prev.map((recipe) =>
      recipe.id === updatedRecipe.id ? updatedRecipe : recipe));
  };
    const toggleFavorite = (id: number) => {
    setFavorites((prev) =>
        prev.includes(id)
        ? prev.filter((favId) => favId !== id)
        : [...prev, id]
    );
    };

   
  return (
    <RecipeContext.Provider
  value={{
    recipes,
    favorites,
    addRecipe,
    deleteRecipe,
    updateRecipe,
    toggleFavorite
  }}
>
      {children}
    </RecipeContext.Provider>
  );
}