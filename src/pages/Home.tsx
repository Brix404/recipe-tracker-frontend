import MainLayout from "../layouts/MainLayout";
import { Link } from "react-router-dom";
import "../styles/Home.css";

export default function Home() {

const categories = ["Breakfast","Lunch","Dinner","Dessert","Snack"];

  return (
    <MainLayout>

{/* HERO */}
<section className="hero">
<h1>Welcome to Recipe Notes</h1>
<p>Save your favorite recipes and organize them easily.</p>

<Link to="/add-recipe">
<button>Add Your First Recipe</button>
</Link>
</section>


{/* FEATURES */}
<section className="features">

<h2>Why Use Recipe Notes?</h2>

<div className="feature-grid">

<div className="feature-card">
<h3>Save Recipes</h3>
<p>Store all your cooking ideas in one place.</p>
</div>

<div className="feature-card">
<h3>Favorites</h3>
<p>Quickly access the recipes you love most.</p>
</div>

<div className="feature-card">
<h3>Categories</h3>
<p>Organize meals by breakfast, lunch, dinner and more.</p>
</div>

<div className="feature-card">
<h3>Search</h3>
<p>Find recipes instantly with search.</p>
</div>

</div>
</section>


{/* CATEGORIES */}
<section className="categories">

<h2>Browse by Category</h2>

<div className="category-grid">

{categories.map((cat)=>(
<Link
key={cat}
to={`/categories/${cat}`}
style={{textDecoration:"none",color:"black"}}
>

<div className="category-card">
{cat}
</div>

</Link>
))}

</div>

</section>


{/* BLOG SECTION */}

<section className="blog">

<h2>Cooking Tips & Ideas</h2>

<div className="blog-grid">

<div className="blog-card">
<img src="https://images.unsplash.com/photo-1490645935967-10de6ba17061"/>
<div className="blog-card-content">
<h3>Quick Breakfast Ideas</h3>
<p>Start your day with healthy and fast meals.</p>
</div>
</div>

<div className="blog-card">
<img src="https://images.unsplash.com/photo-1504674900247-0877df9cc836"/>
<div className="blog-card-content">
<h3>Easy Dinner Recipes</h3>
<p>Simple meals you can cook after work.</p>
</div>
</div>

<div className="blog-card">
<img src="https://images.unsplash.com/photo-1551024601-bec78aea704b"/>
<div className="blog-card-content">
<h3>Dessert Inspirations</h3>
<p>Sweet treats for every occasion.</p>
</div>
</div>

</div>

</section>


{/* CALL TO ACTION */}

<section className="cta">

<h2>Have your own recipe?</h2>

<p>Add it now and start building your personal cookbook.</p>

<Link to="/add-recipe">
<button>Add Recipe</button>
</Link>

</section>

    </MainLayout>
  );
}