import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../services/api';

const EditRecipe = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        title: '',
        ingredients: '',
        instructions: '',
        photo: null,
    });
    const [preview, setPreview] = useState(null);
    const [loading, setLoading] = useState(true);

    const { title, ingredients, instructions } = formData;

    useEffect(() => {
        const fetchRecipe = async () => {
            try {
                const res = await api.get(`/recipes/${id}`);
                const recipe = res.data;
                setFormData({
                    title: recipe.title,
                    ingredients: recipe.ingredients.join(', '),
                    instructions: recipe.instructions,
                    photo: null
                });
                if (recipe.photo) {
                    setPreview(`http://localhost:5000${recipe.photo}`);
                }
                setLoading(false);
            } catch (err) {
                console.error(err);
                alert('Error fetching recipe');
                navigate('/');
            }
        };
        fetchRecipe();
    }, [id, navigate]);

    const onChange = (e) =>
        setFormData({ ...formData, [e.target.name]: e.target.value });

    const onFileChange = (e) => {
        setFormData({ ...formData, photo: e.target.files[0] });
        setPreview(URL.createObjectURL(e.target.files[0]));
    };

    const onSubmit = async (e) => {
        e.preventDefault();
        const data = new FormData();
        data.append('title', title);
        data.append('ingredients', ingredients);
        data.append('instructions', instructions);
        if (formData.photo) {
            data.append('photo', formData.photo);
        }

        try {
            await api.put(`/recipes/${id}`, data, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                },
            });
            navigate(`/recipe/${id}`);
        } catch (err) {
            console.error(err);
            alert('Error updating recipe');
        }
    };

    if (loading) return <div>Loading...</div>;

    return (
        <div className="row justify-content-center">
            <div className="col-md-8">
                <div className="card mt-5">
                    <div className="card-body">
                        <h2 className="text-center mb-4">Edit Recipe</h2>
                        <form onSubmit={onSubmit}>
                            <div className="mb-3">
                                <label className="form-label">Recipe Title</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    name="title"
                                    value={title}
                                    onChange={onChange}
                                    required
                                />
                            </div>
                            <div className="mb-3">
                                <label className="form-label">Ingredients (comma separated)</label>
                                <textarea
                                    className="form-control"
                                    name="ingredients"
                                    value={ingredients}
                                    onChange={onChange}
                                    required
                                ></textarea>
                            </div>
                            <div className="mb-3">
                                <label className="form-label">Instructions</label>
                                <textarea
                                    className="form-control"
                                    name="instructions"
                                    rows="5"
                                    value={instructions}
                                    onChange={onChange}
                                    required
                                ></textarea>
                            </div>
                            <div className="mb-3">
                                <label className="form-label">Photo (Optional)</label>
                                <input
                                    type="file"
                                    className="form-control"
                                    onChange={onFileChange}
                                />
                                {preview && (
                                    <img
                                        src={preview}
                                        alt="Preview"
                                        className="img-fluid mt-2"
                                        style={{ maxHeight: '200px' }}
                                    />
                                )}
                            </div>
                            <button type="submit" className="btn btn-primary w-100">
                                Update Recipe
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default EditRecipe;
