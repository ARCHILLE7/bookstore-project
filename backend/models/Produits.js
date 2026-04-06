import mongoose from "mongoose";

const prodSchema = new mongoose.Schema(
    {
        title:{
            type:String,
            required:[true, "Le titre est obligatoire"],
            trim: true,
            minlength: [3, "Le titre doit avoir au moins 3 caractères"]
        },
        author:{
            type:String,
            required:[true, "L'auteur est obligatoire"],
            trim: true
        },
        price:{
            type:Number,
            required:[true, "Le prix est obligatoire"],
            min:[0, "Le prix doit être positif"]
        },
        published_at:{
            type:Date,
            default:Date.now
        },
        category:{
            type:mongoose.Schema.Types.ObjectId,
            ref:"Category",
            required:[true, "La catégorie est obligatoire"]
        },
        likes: {
            type: Number,
            default: 0,
            min: [0, "Le nombre de likes ne peut pas être négatif"]
        },
        createdAt: {
            type: Date,
            default: Date.now
        },
        updatedAt: {
            type: Date,
            default: Date.now
        }
    },
    {
        timestamps: true
    }
)

const Produits=mongoose.model("Prod",prodSchema);
export default Produits ;
