import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import api from '../services/api';

const RecipeDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [recipe, setRecipe] = useState(null);
    const [comment, setComment] = useState('');
    const [user, setUser] = useState(null);

    useEffect(() => {
        const fetchRecipe = async () => {
            try {
                const res = await api.get(`/recipes/${id}`);
                setRecipe(res.data);
            } catch (err) {
                console.error(err);
            }
        };

        const fetchUser = async () => {
            try {
                const res = await api.get('/auth/user');
                setUser(res.data);
            } catch (err) {
                // Not logged in
            }
        };

        fetchRecipe();
        if (localStorage.getItem('token')) {
            fetchUser();
        }
    }, [id]);

    const onCommentSubmit = async (e) => {
        e.preventDefault();
        try {
            const res = await api.post(`/recipes/comment/${id}`, { text: comment });
            setRecipe({ ...recipe, comments: res.data });
            setComment('');
        } catch (err) {
            console.error(err);
        }
    };

    const addToFavorites = async () => {
        try {
            await api.put(`/users/favorites/${id}`);
            alert('Updated favorites!');
        } catch (err) {
            console.error(err);
        }
    };

    const deleteRecipe = async () => {
        if (window.confirm('Are you sure you want to delete this recipe?')) {
            try {
                await api.delete(`/recipes/${id}`);
                navigate('/');
            } catch (err) {
                console.error(err);
                alert('Failed to delete recipe');
            }
        }
    };

    if (!recipe) return <div>Loading...</div>;

    return (
        <div className="row mt-4">
            <div className="col-md-8 mx-auto">
                <div className="card mb-4">
                    {recipe.photo && (
                        <img
                            src={`http://localhost:5000${recipe.photo}`}
                            className="card-img-top"
                            alt={recipe.title}
                            style={{ maxHeight: '400px', objectFit: 'cover' }}
                        />
                    )}
                    <div className="card-body">
                        <div className="d-flex justify-content-between align-items-center mb-3">
                            <h1 className="card-title">{recipe.title}</h1>
                            <div>
                                {user && user._id === recipe.author._id && (
                                    <>
                                        <Link to={`/edit-recipe/${id}`} className="btn btn-warning me-2">
                                            Edit
                                        </Link>
                                        <button className="btn btn-danger me-2" onClick={deleteRecipe}>
                                            Delete
                                        </button>
                                    </>
                                )}
                                {user && (
                                    <button className="btn btn-outline-danger" onClick={addToFavorites}>
                                        <i className="bi bi-heart"></i> Favorite
                                    </button>
                                )}
                            </div>
                        </div>
                        <p className="text-muted">By {recipe.author.username} on {new Date(recipe.createdAt).toLocaleDateString()}</p>

                        <h4>Ingredients</h4>
                        <ul>
                            {recipe.ingredients.map((item, index) => (
                                <li key={index}>{item}</li>
                            ))}
                        </ul>

                        <h4>Instructions</h4>
                        <p style={{ whiteSpace: 'pre-wrap' }}>{recipe.instructions}</p>
                    </div>
                </div>

                <div className="card">
                    <div className="card-body">
                        <h3>Comments</h3>
                        {recipe.comments.map((comment) => (
                            <div key={comment._id} className="mb-3 border-bottom pb-2">
                                <strong>{comment.user.username}</strong>
                                <span className="text-muted ms-2" style={{ fontSize: '0.8rem' }}>
                                    {new Date(comment.date).toLocaleDateString()}
                                </span>
                                <p className="mb-0">{comment.text}</p>
                            </div>
                        ))}

                        {user ? (
                            <form onSubmit={onCommentSubmit} className="mt-4">
                                <div className="mb-3">
                                    <textarea
                                        className="form-control"
                                        rows="3"
                                        placeholder="Add a comment..."
                                        value={comment}
                                        onChange={(e) => setComment(e.target.value)}
                                        required
                                    ></textarea>
                                </div>
                                <button type="submit" className="btn btn-primary">Post Comment</button>
                            </form>
                        ) : (
                            <p>Please login to comment.</p>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default RecipeDetails;
