import { useContext } from "react";
import { useParams } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import { RecipeContext } from "../context/RecipeContext";

export default function RecipeDetails() {
  const { id } = useParams();
  const context = useContext(RecipeContext);

  if (!context) return null;

  const { recipes } = context;

  const recipe = recipes.find(
    (recipe) => recipe.id === Number(id)
  );

  if (!recipe) {
    return (
      <MainLayout>
        <h2>Recipe not found</h2>
      </MainLayout>
    );
  }

  return (
    <MainLayout>
      <h1>{recipe.title}</h1>

      <p>{recipe.description}</p>

      <h3>Ingredients</h3>
      <ul>
        {recipe.ingredients?.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>

      <h3>Steps</h3>
      <ol>
        {recipe.steps?.map((step, index) => (
          <li key={index}>{step}</li>
        ))}
      </ol>
    </MainLayout>
  );
}