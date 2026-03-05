import { useContext, useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import { RecipeContext } from "../context/RecipeContext";
import "../styles/AddRecipe.css";

export default function AddRecipe() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [ingredients, setIngredients] = useState("");
  const [steps, setSteps] = useState("");
  const [category, setCategory] = useState("");

  const context = useContext(RecipeContext);
  const navigate = useNavigate();

  if (!context) return null;

  const { recipes, addRecipe, updateRecipe } = context;

  const { id } = useParams();
  const isEditMode = Boolean(id);

  useEffect(() => {
    if (isEditMode) {
      const recipeToEdit = recipes.find(
        (recipe) => recipe.id === Number(id)
      );

      if (recipeToEdit) {
        setTitle(recipeToEdit.title);
        setDescription(recipeToEdit.description);
        setIngredients(recipeToEdit.ingredients.join("\n"));
        setSteps(recipeToEdit.steps.join("\n"));
        setCategory(recipeToEdit.category);
      }
    }
  }, [id, isEditMode, recipes]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const formattedIngredients = ingredients
      .split("\n")
      .filter((item) => item.trim() !== "");

    const formattedSteps = steps
      .split("\n")
      .filter((item) => item.trim() !== "");

    if (isEditMode) {
      updateRecipe({
        id: Number(id),
        title,
        description,
        ingredients: formattedIngredients,
        steps: formattedSteps,
        category,
      });
    } else {
      addRecipe({
        id: Date.now(),
        title,
        description,
        ingredients: formattedIngredients,
        steps: formattedSteps,
        category,
      });
    }

    navigate("/recipes");
  };

  return (
    <MainLayout>
      <div className="recipe-form-container">
        <h1>{isEditMode ? "Edit Recipe " : "Add New Recipe "}</h1>

        <form onSubmit={handleSubmit} className="recipe-form">

          <div className="form-group">
            <label>Title</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label>Description</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label>Ingredients (one per line)</label>
            <textarea
              value={ingredients}
              onChange={(e) => setIngredients(e.target.value)}
              rows={5}
            />
          </div>

          <div className="form-group">
            <label>Steps (one per line)</label>
            <textarea
              value={steps}
              onChange={(e) => setSteps(e.target.value)}
              rows={5}
            />
          </div>

          <div className="form-group">
            <label>Category</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              <option value="">Select category</option>
              <option value="Breakfast">Breakfast</option>
              <option value="Lunch">Lunch</option>
              <option value="Dinner">Dinner</option>
              <option value="Dessert">Dessert</option>
              <option value="Snack">Snack</option>
            </select>
          </div>

          <button type="submit" className="btn-save">
            {isEditMode ? "Update Recipe" : "Save Recipe"}
          </button>

        </form>
      </div>
    </MainLayout>
  );
}