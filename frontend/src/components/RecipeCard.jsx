import React from 'react';
import { Link } from 'react-router-dom';

const RecipeCard = ({ recipe }) => {
    return (
        <div className="col-md-4 mb-4">
            <div className="card h-100">
                {recipe.photo && (
                    <img
                        src={`http://localhost:5000${recipe.photo}`}
                        className="card-img-top"
                        alt={recipe.title}
                        style={{ height: '200px', objectFit: 'cover' }}
                    />
                )}
                <div className="card-body">
                    <h5 className="card-title">{recipe.title}</h5>
                    <p className="card-text text-muted">By {recipe.author.username}</p>
                    <Link to={`/recipe/${recipe._id}`} className="btn btn-primary">
                        View Recipe
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default RecipeCard;
