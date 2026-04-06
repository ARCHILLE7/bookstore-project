
import mongoose from "mongoose";

const catSchema = new mongoose.Schema(
    {
        name:{
            type:String,
            required:[true, "Le nom de la catégorie est obligatoire"],
            unique: true,
            trim: true,
            minlength: [3, "Le nom doit avoir au moins 3 caractères"]
        },
        description: {
            type: String,
            trim: true,
            default: ""
        },
        createdAt: {
            type: Date,
            default: Date.now
        }
    },
    {
        timestamps: false
    }
);

const Category=mongoose.model("Category",catSchema);
export default Category ;
