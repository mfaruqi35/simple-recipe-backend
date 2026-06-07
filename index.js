const express = require("express");
const app = express();
const PORT = 3000;

app.use(express.json());

// In-memory storage
let recipes = [];
let nextId = 1;

// GET all recipes
app.get("/recipes", (req, res) => {
  res.json(recipes);
});

// GET single recipe by ID
app.get("/recipes/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const recipe = recipes.find((r) => r.id === id);

  if (!recipe) {
    return res.status(404).json({ message: "Recipe not found" });
  }

  res.json(recipe);
});

// POST create new recipe
app.post("/recipes", (req, res) => {
  const { name, ingredients, instructions, category } = req.body;

  if (!name || !ingredients || !instructions) {
    return res
      .status(400)
      .json({ message: "name, ingredients, and instructions are required" });
  }

  const newRecipe = {
    id: nextId++,
    name,
    ingredients,
    instructions,
    category: category || "Uncategorized",
    createdAt: new Date().toISOString(),
  };

  recipes.push(newRecipe);
  res.status(201).json(newRecipe);
});

// PUT update recipe by ID
app.put("/recipes/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const index = recipes.findIndex((r) => r.id === id);

  if (index === -1) {
    return res.status(404).json({ message: "Recipe not found" });
  }

  const { name, ingredients, instructions, category } = req.body;

  recipes[index] = {
    ...recipes[index],
    name: name ?? recipes[index].name,
    ingredients: ingredients ?? recipes[index].ingredients,
    instructions: instructions ?? recipes[index].instructions,
    category: category ?? recipes[index].category,
    updatedAt: new Date().toISOString(),
  };

  res.json(recipes[index]);
});

// DELETE recipe by ID
app.delete("/recipes/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const index = recipes.findIndex((r) => r.id === id);

  if (index === -1) {
    return res.status(404).json({ message: "Recipe not found" });
  }

  const deleted = recipes.splice(index, 1)[0];
  res.json({ message: "Recipe deleted", recipe: deleted });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
