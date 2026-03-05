import { useContext } from "react";
import MainLayout from "../layouts/MainLayout";
import { RecipeContext } from "../context/RecipeContext";
import { useParams } from "react-router-dom";

export default function Categories() {
  const context = useContext(RecipeContext);
  const categories = ["Breakfast", "Lunch", "Dinner", "Dessert", "Snack"];
  const { categoryName } = useParams();

  if (!context) return null;

  const { recipes } = context;

  return (
    <MainLayout>
      <h1 style={{ fontSize: "28px", marginBottom: "25px" }}>
        Recipe Categories 📂
      </h1>

      {categories.map((cat) => {
        const filteredRecipes = recipes.filter(
          (recipe) =>
            recipe.category === cat &&
            (!categoryName || categoryName === cat)
        );

        return (
          <div key={cat} style={{ marginBottom: "30px" }}>
            <h2>{cat}</h2>

            {filteredRecipes.length === 0 ? (
              <p style={{ color: "#777" }}>No recipes yet.</p>
            ) : (
              <ul>
                {filteredRecipes.map((recipe) => (
                  <li key={recipe.id}>{recipe.title}</li>
                ))}
              </ul>
            )}
          </div>
        );
      })}
    </MainLayout>
  );
}