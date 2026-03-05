import { useContext, useState } from "react";
import MainLayout from "../layouts/MainLayout";
import { Link } from "react-router-dom";
import { RecipeContext } from "../context/RecipeContext";
import "../styles/Recipes.css";

export default function Recipes() {
 const context = useContext(RecipeContext);

if (!context) return null;

const { recipes, deleteRecipe, favorites, toggleFavorite } = context;
const [search, setSearch] = useState("");
const [selectedRecipe, setSelectedRecipe] = useState<any | null>(null);

  return (
    <MainLayout>
      <h1 style={{ fontSize: "28px", marginBottom: "25px" }}>
        All Recipes 🍽️
      </h1>
      <input
  type="text"
  placeholder="Search recipes..."
  value={search}
  onChange={(e) => setSearch(e.target.value)}
  style={{
    padding: "10px",
    width: "100%",
    marginBottom: "20px",
    borderRadius: "8px",
    border: "1px solid #ddd",
  }}
/>
      <Link to="/add-recipe">
        <button style={{ marginBottom: "20px" }}>
          Add Recipe
        </button>
      </Link>

      {recipes.length === 0 ? (
        <p>No recipes yet. Add one!</p>
      ) : (
       <div className="recipe-grid">
            {recipes.length === 0 && (
  <div
    style={{
      textAlign: "center",
      padding: "40px",
      color: "#777",
    }}
  >
    <h2>No recipes yet 🍽️</h2>
    <p>Click "Add Recipe" to create your first one.</p>
  </div>
)}
       {recipes
  .filter((recipe) =>
    recipe.title.toLowerCase().includes(search.toLowerCase())
  )
  .map((recipe) => {
    const isFavorite = favorites.includes(recipe.id);

    return (
      <div key={recipe.id} className="recipe-card">
<div key={recipe.id} style={{ border:"1px solid #ddd", borderRadius:"12px", padding:"20px" }}>
  
  <Link to={`/recipe/${recipe.id}`} style={{ textDecoration:"none", color:"black" }}>
    <h2 className="recipe-title">{recipe.title}</h2>
  </Link>

  <p>{recipe.description}</p>

<button
  type="button"
  onClick={() => setSelectedRecipe(recipe)}
  style={{
    marginTop: "10px",
    padding: "6px 10px",
    border: "none",
    backgroundColor: "#1976d2",
    color: "white",
    cursor: "pointer",
    borderRadius: "6px",
  }}
>
  See Recipe
</button>

       <p className="recipe-category">
Category: {recipe.category}
</p>
       
</div>
<div className="recipe-actions">
    
  <button
  onClick={() => toggleFavorite(recipe.id)}
  className="btn btn-favorite"
>
    {isFavorite ? "★ Favorited" : "☆ Favorite"}
  </button>

  <Link to={`/edit-recipe/${recipe.id}`}>
    <button className="btn btn-dark">
      Edit
    </button>
  </Link>

  <button
  onClick={() => deleteRecipe(recipe.id)}
  className="btn btn-danger"
>
    Delete
  </button>
</div>
    </div>
);
})}
        </div>
      )}
      {selectedRecipe && (

  <div className="recipe-modal-overlay">

   <div className="recipe-modal">
    
      <h2>{selectedRecipe.title}</h2>
      <p>{selectedRecipe.description}</p>

      <h4>Ingredients</h4>
      <ul>
        {selectedRecipe.ingredients?.map((item: string, index: number) => (
          <li key={index}>{item}</li>
        ))}
      </ul>

      <h4>Steps</h4>
      <ol>
        {selectedRecipe.steps?.map((step: string, index: number) => (
          <li key={index}>{step}</li>
        ))}
      </ol>

      <button
        onClick={() => setSelectedRecipe(null)}
        style={{
          marginTop: "20px",
          backgroundColor: "black",
          color: "white",
          padding: "8px 12px",
          border: "none",
          cursor: "pointer",
        }}
      >
        Close
      </button>
    </div>
 </div>
)}

{selectedRecipe && (
  <div
    style={{
      position: "fixed",
      top: "0",
      left: "0",
      width: "100vw",
      height: "100vh",
      backgroundColor: "rgba(0,0,0,0.5)",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      zIndex: 9999,
    }}
  >
    <div
      style={{
        backgroundColor: "white",
        padding: "30px",
        borderRadius: "12px",
        width: "500px",
        maxHeight: "80vh",
        overflowY: "auto",
      }}
    >
      <h2>{selectedRecipe.title}</h2>
      <p>{selectedRecipe.description}</p>

      <h4>Ingredients</h4>
      <ul>
        {selectedRecipe.ingredients?.map((item: string, index: number) => (
          <li key={index}>{item}</li>
        ))}
      </ul>

      <h4>Steps</h4>
      <ol>
        {selectedRecipe.steps?.map((step: string, index: number) => (
          <li key={index}>{step}</li>
        ))}
      </ol>

      <button
        onClick={() => setSelectedRecipe(null)}
        style={{
          marginTop: "20px",
          padding: "8px 12px",
          border: "none",
          backgroundColor: "black",
          color: "white",
          cursor: "pointer",
        }}
      >
        Close
      </button>
    </div>
  </div>
)}

</MainLayout>
  );
}