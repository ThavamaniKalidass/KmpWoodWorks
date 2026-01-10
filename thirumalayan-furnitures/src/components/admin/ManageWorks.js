import React, { useState, useEffect } from 'react';
import { API_BASE_URL } from '../../config';
import './Admin.css'; // Reuse admin styles or create specific ones

const ManageWorks = () => {
    const CATEGORIES = ["Modular Kitchen", "TV Showcase", "Cupboard", "Wood Door", "Wood Window", "PVC Works", "Aluminium Works"];
    const [worksData, setWorksData] = useState({});
    const [selectedCategory, setSelectedCategory] = useState(CATEGORIES[0]);

    // Fetch data (similar to RecentWorks but flat list might be better? sticking to category view for consistency)
    const fetchWorks = async () => {
        try {
            const response = await fetch(`${API_BASE_URL}/api/works`);
            if (response.ok) {
                const data = await response.json();
                setWorksData(data);
            }
        } catch (error) {
            console.error('Error fetching works:', error);
        }
    };

    useEffect(() => {
        fetchWorks();
    }, []);

    const handleImageUpload = async (e) => {
        const file = e.target.files[0];
        if (file && selectedCategory) {
            const formData = new FormData();
            formData.append('image', file);
            formData.append('category', selectedCategory);

            try {
                const response = await fetch(`${API_BASE_URL}/api/works`, {
                    method: 'POST',
                    headers: {
                        'x-admin-token': localStorage.getItem('adminToken')
                    },
                    body: formData
                });

                if (response.ok) {
                    fetchWorks();
                    alert('Image uploaded successfully!');
                } else {
                    alert('Failed to upload image.');
                }
            } catch (error) {
                console.error('Error uploading image:', error);
                alert('Error uploading image.');
            }
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm("Are you sure you want to delete this image?")) {
            try {
                const response = await fetch(`${API_BASE_URL}/api/works/${id}`, {
                    method: 'DELETE',
                    headers: {
                        'x-admin-token': localStorage.getItem('adminToken')
                    }
                });

                if (response.ok) {
                    fetchWorks();
                } else {
                    alert('Failed to delete image.');
                }
            } catch (error) {
                console.error('Error deleting image:', error);
            }
        }
    };

    return (
        <div className="manage-works fade-in">
            <h1>Manage Works</h1>

            <div className="upload-section">
                <h3>Upload New Work</h3>
                <div className="upload-controls">
                    <select
                        value={selectedCategory}
                        onChange={(e) => setSelectedCategory(e.target.value)}
                        className="modern-select"
                    >
                        {CATEGORIES.map(cat => <option key={cat} value={cat}>{cat}</option>)}
                    </select>

                    <div className="file-input-wrapper">
                        <label className="custom-file-btn">
                            Choose Image
                            <input type="file" onChange={handleImageUpload} />
                        </label>
                    </div>
                </div>
            </div>

            <div className="works-list">
                <h3>Current Works in {selectedCategory}</h3>
                <div className="works-grid">
                    {worksData[selectedCategory]?.map(work => (
                        <div key={work.id} className="work-card">
                            <img src={work.src} alt={work.alt} />
                            <button
                                onClick={() => handleDelete(work.id)}
                                className="delete-btn"
                                title="Delete Image"
                            >
                                &times;
                            </button>
                        </div>
                    ))}
                    {(!worksData[selectedCategory] || worksData[selectedCategory].length === 0) && <p>No images found in this category.</p>}
                </div>
            </div>
        </div>
    );
};

export default ManageWorks;
