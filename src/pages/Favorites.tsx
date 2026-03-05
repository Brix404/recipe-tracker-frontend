import { useContext, useState } from "react";
import MainLayout from "../layouts/MainLayout";
import { Link } from "react-router-dom";
import { RecipeContext } from "../context/RecipeContext";

export default function Favorites() {
  const context = useContext(RecipeContext);

  if (!context) return null;

  const { recipes, favorites, deleteRecipe, toggleFavorite } = context;

  const favoriteRecipes = recipes.filter((recipe) =>
    favorites.includes(recipe.id)
  );

  return (
    <MainLayout>
      <h1 style={{ fontSize: "28px", marginBottom: "25px" }}>
        Favorite Recipes 
      </h1>

      {favoriteRecipes.length === 0 ? (
        <p>No favorite recipes yet.</p>
      ) : (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
            gap: "20px",
          }}
        >
          {favoriteRecipes.map((recipe) => {
            const isFavorite = favorites.includes(recipe.id);

            return (
              <div
                key={recipe.id}
                style={{
                  border: "1px solid #ddd",
                  borderRadius: "12px",
                  padding: "20px",
                  boxShadow: "0 4px 10px rgba(0,0,0,0.05)",
                }}
              >
                <h2>{recipe.title}</h2>
                <p>{recipe.description}</p>

                <h4>Ingredients:</h4>
                <ul>
                  {recipe.ingredients?.map((item, index) => (
                    <li key={index}>{item}</li>
                  ))}
                </ul>

                <h4>Steps:</h4>
                <ol>
                  {recipe.steps?.map((step, index) => (
                    <li key={index}>{step}</li>
                  ))}
                </ol>

                <button
                  onClick={() => toggleFavorite(recipe.id)}
                  style={{
                    marginTop: "10px",
                    marginRight: "10px",
                    padding: "6px 10px",
                    border: "none",
                    backgroundColor: "gold",
                    color: "black",
                    cursor: "pointer",
                  }}
                >
                  ★ Remove Favorite
                </button>

                <div
                  style={{
                    marginTop: "10px",
                    display: "flex",
                    gap: "10px",
                  }}
                >
                  <Link to={`/edit-recipe/${recipe.id}`}>
                    <button>Edit</button>
                  </Link>

                  <button onClick={() => deleteRecipe(recipe.id)}>
                    Delete
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </MainLayout>
  );
}