import React, { useEffect, useState } from 'react';
import api from '../services/api';
import RecipeCard from '../components/RecipeCard';

const Profile = () => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchProfile = async () => {
            try {
                const res = await api.get('/users/profile');
                setUser(res.data);
                setLoading(false);
            } catch (err) {
                console.error(err);
                setLoading(false);
            }
        };

        fetchProfile();
    }, []);

    if (loading) return <div>Loading...</div>;
    if (!user) return <div>Error loading profile</div>;

    return (
        <div>
            <div className="card mb-4">
                <div className="card-body">
                    <h2>Profile</h2>
                    <p><strong>Username:</strong> {user.username}</p>
                    <p><strong>Email:</strong> {user.email}</p>
                </div>
            </div>

            <h3>My Favorites</h3>
            <div className="row">
                {user.favorites && user.favorites.length > 0 ? (
                    user.favorites.map((recipe) => (
                        <RecipeCard key={recipe._id} recipe={recipe} />
                    ))
                ) : (
                    <div className="col-12">
                        <p>No favorites yet.</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Profile;
