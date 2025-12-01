import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';

const CreateRecipe = () => {
    const [formData, setFormData] = useState({
        title: '',
        ingredients: '',
        instructions: '',
    });
    const [photo, setPhoto] = useState(null);
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const { title, ingredients, instructions } = formData;

    const onChange = (e) =>
        setFormData({ ...formData, [e.target.name]: e.target.value });

    const onFileChange = (e) => {
        setPhoto(e.target.files[0]);
    };

    const onSubmit = async (e) => {
        e.preventDefault();
        const data = new FormData();
        data.append('title', title);
        data.append('ingredients', ingredients);
        data.append('instructions', instructions);
        if (photo) {
            data.append('photo', photo);
        }

        try {
            await api.post('/recipes', data, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                },
            });
            navigate('/');
        } catch (err) {
            setError('Error creating recipe');
            console.error(err);
        }
    };

    return (
        <div className="row justify-content-center">
            <div className="col-md-8">
                <div className="card mt-5">
                    <div className="card-body">
                        <h2 className="text-center mb-4">Add New Recipe</h2>
                        {error && <div className="alert alert-danger">{error}</div>}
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
                                    rows="3"
                                    required
                                ></textarea>
                            </div>
                            <div className="mb-3">
                                <label className="form-label">Instructions</label>
                                <textarea
                                    className="form-control"
                                    name="instructions"
                                    value={instructions}
                                    onChange={onChange}
                                    rows="5"
                                    required
                                ></textarea>
                            </div>
                            <div className="mb-3">
                                <label className="form-label">Photo</label>
                                <input
                                    type="file"
                                    className="form-control"
                                    onChange={onFileChange}
                                />
                            </div>
                            <button type="submit" className="btn btn-primary w-100">
                                Create Recipe
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CreateRecipe;
