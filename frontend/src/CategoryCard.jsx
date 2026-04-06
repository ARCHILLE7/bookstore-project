

function CategoryCard({nom_cat , description}){
    return (
        <div className="card">
            <h3>Catégorie</h3>
            <p> Nom de la Catégorie : {nom_cat}</p>
            <p> Description : {description}</p>
        </div>
    )

}
export default CategoryCard