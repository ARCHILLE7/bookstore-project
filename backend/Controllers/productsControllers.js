
import Produits from "../models/Produits.js";

export const Home = (req, res) => {
  res.json({ message: "Bienvenue sur l'API Book Store" });
};

export const AllProduct = async (req, res) => {
  try {
    const { categoryId } = req.query;
    const filter = categoryId ? { category: categoryId } : {};

    const produits = await Produits.find(filter).populate("category").sort({ createdAt: -1 });
    res.json(produits);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Erreur serveur", error: error.message });
  }
};

export const DeleteProduct = async (req, res) => {
  const { id } = req.params;
  if (!id) {
    return res.status(400).json({ message: "ID du produit manquant" });
  }

  try {
    const deleted = await Produits.findByIdAndDelete(id);
    if (!deleted) {
      return res.status(404).json({ message: "Produit non trouvé" });
    }
    res.json({ success: true, message: "Le produit a été supprimé avec succès" });
  } catch (error) {
    console.error(error);
    res.status(400).json({ message: "Erreur lors de la suppression", error: error.message });
  }
};

export const AddProduct = async (req, res) => {
  try {
    // Validation des champs obligatoires
    const { title, author, price, category } = req.body;
    
    if (!title || !author || !price || !category) {
      return res.status(400).json({ 
        message: "Tous les champs obligatoires doivent être complétés (titre, auteur, prix, catégorie)" 
      });
    }

    const newProd = new Produits(req.body);
    const savedProd = await newProd.save();
    
    // Populate la catégorie pour la réponse
    const populated = await savedProd.populate("category");
    
    res.status(201).json({ 
      success: true, 
      message: "Produit créé avec succès", 
      data: populated 
    });
  } catch (error) {
    console.error(error);
    res.status(400).json({ 
      message: "Erreur lors de la création du produit", 
      error: error.message 
    });
  }
};

export const ModifyProduct = async (req, res) => {
  const { id } = req.params;
  if (!id) {
    return res.status(400).json({ message: "ID du produit manquant" });
  }

  try {
    const updated = await Produits.findByIdAndUpdate(id, req.body, {
      new: true,
      runValidators: true,
    }).populate("category");

    if (!updated) {
      return res.status(404).json({ message: "Produit non trouvé" });
    }

    res.json({ 
      success: true, 
      message: "Produit mis à jour avec succès", 
      data: updated 
    });
  } catch (error) {
    console.error(error);
    res.status(400).json({ 
      message: "Erreur lors de la mise à jour du produit", 
      error: error.message 
    });
  }
};

export const getProductById = async (req, res) => {
  const { id } = req.params;
  if (!id) return res.status(400).json({ message: "ID du produit manquant" });

  try {
    const produit = await Produits.findById(id).populate("category");
    if (!produit) return res.status(404).json({ message: "Produit non trouvé" });
    res.json(produit);
  } catch (error) {
    console.error(error);
    res.status(400).json({ message: "ID invalide ou erreur serveur", error: error.message });
  }
};

export const likeProduct = async (req, res) => {
  const { id } = req.params;
  if (!id) return res.status(400).json({ message: "ID du produit manquant" });

  try {
    const produit = await Produits.findByIdAndUpdate(
      id,
      { $inc: { likes: 1 } },
      { new: true }
    ).populate("category");

    if (!produit) return res.status(404).json({ message: "Produit non trouvé" });

    res.json({
      success: true,
      message: "Like ajouté avec succès",
      data: produit
    });
  } catch (error) {
    console.error(error);
    res.status(400).json({
      message: "Erreur lors de l'ajout du like",
      error: error.message
    });
  }
};
