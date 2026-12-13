import React, { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route, Link, useParams } from "react-router-dom";

const API_KEY = "e816906aa98944f3a37412b828528376";

function Home() {
  const [query, setQuery] = useState("pasta");
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [searched, setSearched] = useState(false);

  async function handleSearch(e) {
    e.preventDefault();
    const trimmed = query.trim();
    if (!trimmed) return;

    setLoading(true);
    setError("");
    setSearched(true);

    try {
      const url = `https://api.spoonacular.com/recipes/complexSearch?apiKey=${API_KEY}&query=${encodeURIComponent(trimmed)}`;
      const response = await fetch(url);
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to fetch recipes.");
      }

      setRecipes(data.results || []);
    } catch (err) {
      setError(err.message || "Error fetching recipes.");
      setRecipes([]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <form className="search-form" onSubmit={handleSearch}>
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search for recipes (e.g. pasta)"
        />
        <button type="submit">SEARCH</button>
      </form>

      {loading && <p className="status-msg">Loading recipes...</p>}
      {error && <p className="error-msg">{error}</p>}
      {!loading && !error && searched && recipes.length === 0 && (
        <p className="status-msg">No recipes found.</p>
      )}

      <div className="recipe-grid">
        {recipes.map((recipe) => (
          <div className="recipe-card" key={recipe.id}>
            <img src={recipe.image} alt={recipe.title} />
            <Link to={`/recipe/${recipe.id}`}>{recipe.title}</Link>
          </div>
        ))}
      </div>
    </div>
  );
}

function RecipeDetails() {
  const { id } = useParams();
  const [recipe, setRecipe] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError("");

    fetch(`https://api.spoonacular.com/recipes/${id}/information?apiKey=${API_KEY}`)
      .then((res) => res.json().then((data) => ({ ok: res.ok, data })))
      .then(({ ok, data }) => {
        if (cancelled) return;
        if (!ok) {
          throw new Error(data.message || "Failed to load recipe details.");
        }
        setRecipe(data);
      })
      .catch((err) => {
        if (!cancelled) {
          setError(err.message || "Error loading recipe.");
        }
      })
      .finally(() => {
        if (!cancelled) {
          setLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [id]);

  if (loading) {
    return <p className="status-msg">Loading recipe details...</p>;
  }

  if (error) {
    return (
      <div className="details-container">
        <Link className="back-link" to="/">&larr; Back to Search</Link>
        <p className="error-msg">{error}</p>
      </div>
    );
  }

  if (!recipe) return null;

  const steps =
    recipe.analyzedInstructions && recipe.analyzedInstructions.length > 0
      ? recipe.analyzedInstructions[0].steps
      : [];

  return (
    <div className="details-container">
      <Link className="back-link" to="/">&larr; Back to Search</Link>
      <h1>{recipe.title}</h1>
      {recipe.image && (
        <img className="details-image" src={recipe.image} alt={recipe.title} />
      )}

      <div className="details-section">
        <h2>Ingredients</h2>
        {recipe.extendedIngredients && recipe.extendedIngredients.length > 0 ? (
          <ul>
            {recipe.extendedIngredients.map((item, index) => (
              <li key={`${item.id}-${index}`}>{item.original}</li>
            ))}
          </ul>
        ) : (
          <p>No ingredients listed.</p>
        )}
      </div>

      <div className="details-section">
        <h2>Instructions</h2>
        {steps.length > 0 ? (
          <ol>
            {steps.map((step) => (
              <li key={step.number}>{step.step}</li>
            ))}
          </ol>
        ) : recipe.instructions ? (
          <p>{recipe.instructions.replace(/<[^>]+>/g, "")}</p>
        ) : (
          <p>No instructions available.</p>
        )}
      </div>
    </div>
  );
}

function About() {
  return (
    <div className="about-container">
      <h1>About</h1>
      <p>
        This React application was created for CPIT-405 Lab 9 (Working with APIs
        in React.js).
      </p>
      <p>
        It uses the Spoonacular API to search for recipes and view ingredients,
        instructions, and images using React Hooks and React Router.
      </p>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <div className="app-wrapper">
        <header className="navbar">
          <nav className="nav-links">
            <Link to="/">Home</Link>
            <Link to="/about">About</Link>
          </nav>
        </header>

        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/recipe/:id" element={<RecipeDetails />} />
            <Route path="/about" element={<About />} />
          </Routes>
        </main>

        <footer className="footer">CPIT-405 | React Examples</footer>
      </div>
    </BrowserRouter>
  );
}
