import Category from "../models/Category.js";

export const getAllCategories = async (req, res) => {
  try {
    const categories = await Category.find().sort({ name: 1 });
    res.json(categories);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Erreur serveur", error: error.message });
  }
};

export const getCategoryById = async (req, res) => {
  const { id } = req.params;
  if (!id) {
    return res.status(400).json({ message: "ID de la catégorie manquant" });
  }

  try {
    const category = await Category.findById(id);
    if (!category) {
      return res.status(404).json({ message: "Catégorie non trouvée" });
    }
    res.json(category);
  } catch (error) {
    console.error(error);
    res.status(400).json({ message: "ID invalide ou erreur serveur", error: error.message });
  }
};

export const createCategory = async (req, res) => {
  try {
    const { name, description } = req.body;
    
    if (!name || !name.trim()) {
      return res.status(400).json({ message: "Le nom de la catégorie est obligatoire" });
    }

    const newCategory = new Category({ name, description: description || "" });
    const savedCategory = await newCategory.save();
    
    res.status(201).json({ 
      success: true, 
      message: "Catégorie créée avec succès", 
      data: savedCategory 
    });
  } catch (error) {
    console.error(error);
    if (error.code === 11000) {
      return res.status(400).json({ message: "Cette catégorie existe déjà" });
    }
    res.status(400).json({ 
      message: "Erreur lors de la création de la catégorie", 
      error: error.message 
    });
  }
};

export const updateCategory = async (req, res) => {
  const { id } = req.params;
  if (!id) {
    return res.status(400).json({ message: "ID de la catégorie manquant" });
  }

  try {
    const { name, description } = req.body;
    
    if (name && !name.trim()) {
      return res.status(400).json({ message: "Le nom ne peut pas être vide" });
    }

    const updated = await Category.findByIdAndUpdate(
      id, 
      { name, description }, 
      {
        new: true,
        runValidators: true,
      }
    );

    if (!updated) {
      return res.status(404).json({ message: "Catégorie non trouvée" });
    }

    res.json({ 
      success: true, 
      message: "Catégorie mise à jour avec succès", 
      data: updated 
    });
  } catch (error) {
    console.error(error);
    if (error.code === 11000) {
      return res.status(400).json({ message: "Cette catégorie existe déjà" });
    }
    res.status(400).json({ 
      message: "Erreur lors de la mise à jour de la catégorie", 
      error: error.message 
    });
  }
};

export const deleteCategory = async (req, res) => {
  const { id } = req.params;
  if (!id) {
    return res.status(400).json({ message: "ID de la catégorie manquant" });
  }

  try {
    const deleted = await Category.findByIdAndDelete(id);
    if (!deleted) {
      return res.status(404).json({ message: "Catégorie non trouvée" });
    }
    res.json({ 
      success: true, 
      message: "Catégorie supprimée avec succès" 
    });
  } catch (error) {
    console.error(error);
    res.status(400).json({ 
      message: "Erreur lors de la suppression de la catégorie", 
      error: error.message 
    });
  }
};

