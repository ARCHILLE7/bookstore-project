import express from "express";
import dotenv from "dotenv";
import mongoose from "mongoose";
import productsRoutes from "./Routes/productsRoutes.js";
import categoryRoutes from "./Routes/categoryRoutes.js";
import cors from "cors" ;
import Category from "./models/Category.js";
import verifyToken from "./middleware/auth.js";
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors({
  origin: "http://localhost:5173",
  credentials: true
}));
app.use(express.json());

// Routes publiques
app.get("/health", (req, res) => {
  res.json({ status: "ok", message: "Serveur en ligne" });
});

// Middleware d'authentification pour les routes protégées
app.use("/api/products", verifyToken);

// Routes
app.use(productsRoutes);
app.use(categoryRoutes);

// 404 handler
app.use((req, res) => {
  res.status(404).json({ message: "Route non trouvée" });
});

// Error handler
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ 
    message: "Erreur serveur interne", 
    error: process.env.NODE_ENV === "development" ? err.message : undefined 
  });
});

const seedCategories = async () => {
  const predefined = ["Roman", "Science", "Informatique", "Histoire", "Poésie"];

  for (const name of predefined) {
    await Category.findOneAndUpdate(
      { name },
      { name },
      { upsert: true, new: true }
    );
  }
  console.log("Catégories de base initialisées");
};

// Start server
try {
  await mongoose.connect(process.env.DB_URL);
  console.log("Connecté à MongoDB");
  
  await seedCategories();
  
  app.listen(PORT, () => {
    console.log(`Serveur en fonctionnement sur http://localhost:${PORT}`);
  });
} catch (error) {
  console.error("Erreur de démarrage:", error);
  process.exit(1);
}
