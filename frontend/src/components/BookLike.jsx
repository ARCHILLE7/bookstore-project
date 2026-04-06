
import { useState } from "react"
function BookLike({ titre, auteur , categorie }) {
const [likes, setLikes] = useState(0)
return (
    <div className="card">
            <h3>Titre : {titre}</h3>
            <p>Auteur : {auteur}</p>
            <p> Catégorie : {categorie}</p>
            <p>Likes : {likes}</p>
            <button onClick={() => setLikes(likes + 1)}>Like</button>
            <br></br>
            <button onClick={() => setLikes(0)}>Reset_Likes</button>
    </div>
)
}
export default BookLike