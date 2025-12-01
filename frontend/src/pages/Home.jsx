import React, { useEffect, useState } from 'react';
import api from '../services/api';
import RecipeCard from '../components/RecipeCard';

const Home = () => {
    const [recipes, setRecipes] = useState([]);
    const [search, setSearch] = useState('');

    const fetchRecipes = async (searchTerm = '') => {
        try {
            const res = await api.get(`/recipes?search=${searchTerm}`);
            setRecipes(res.data);
        } catch (err) {
            console.error(err);
        }
    };

    useEffect(() => {
        fetchRecipes();
    }, []);

    const onSearchChange = (e) => {
        setSearch(e.target.value);
        fetchRecipes(e.target.value);
    };

    return (
        <div>
            <div className="row mb-4">
                <div className="col-md-6 mx-auto">
                    <input
                        type="text"
                        className="form-control"
                        placeholder="Search recipes..."
                        value={search}
                        onChange={onSearchChange}
                    />
                </div>
            </div>
            <div className="row">
                {recipes.map((recipe) => (
                    <RecipeCard key={recipe._id} recipe={recipe} />
                ))}
                {recipes.length === 0 && (
                    <div className="col-12 text-center">
                        <p>No recipes found.</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Home;
