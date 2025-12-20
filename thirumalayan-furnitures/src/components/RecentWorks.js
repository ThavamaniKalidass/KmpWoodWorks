import React, { useState, useEffect } from 'react';
import './RecentWorks.css';
import w1 from '../assets/work1.jpg';
import w2 from '../assets/work2.jpg';
import w3 from '../assets/work3.jpg';
import w4 from '../assets/work4.jpg';

const RecentWorks = () => {
    // Categories definition
    const CATEGORIES = ["Modular Kitchen", "Interior Works", "Doors", "Window"];

    // Default structure for new user or reset
    const initialData = {
        "Modular Kitchen": [{ id: 1, src: w1, alt: 'Modular Kitchen' }],
        "Interior Works": [
            { id: 2, src: w2, alt: 'Interior Work 1' },
            { id: 3, src: w4, alt: 'Interior Work 2' }
        ],
        "Doors": [],
        "Window": [{ id: 4, src: w3, alt: 'Window Work' }]
    };

    const [worksData, setWorksData] = useState(initialData);
    const [selectedCategory, setSelectedCategory] = useState(null); // null = show category list
    const [isWorkerMode, setIsWorkerMode] = useState(false);

    // Load from localStorage on mount
    useEffect(() => {
        const storedData = localStorage.getItem('thiruGalleryData_v2'); // New key for new structure
        if (storedData) {
            setWorksData(JSON.parse(storedData));
        }
    }, []);

    // Save to localStorage whenever data changes
    useEffect(() => {
        localStorage.setItem('thiruGalleryData_v2', JSON.stringify(worksData));
    }, [worksData]);

    const handleImageUpload = (e) => {
        const file = e.target.files[0];
        if (file && selectedCategory) {
            const reader = new FileReader();
            reader.onloadend = () => {
                const newWork = {
                    id: Date.now(),
                    src: reader.result,
                    alt: selectedCategory + ' Image'
                };

                setWorksData(prevData => ({
                    ...prevData,
                    [selectedCategory]: [...prevData[selectedCategory], newWork]
                }));
            };
            reader.readAsDataURL(file);
        }
    };

    const handleDelete = (id, e) => {
        e.stopPropagation();
        const confirmDelete = window.confirm("Are you sure you want to delete this image?");
        if (confirmDelete && selectedCategory) {
            setWorksData(prevData => ({
                ...prevData,
                [selectedCategory]: prevData[selectedCategory].filter(work => work.id !== id)
            }));
        }
    };

    const handleWorkerLogin = () => {
        const password = prompt("Enter Worker Password:");
        if (password === "admin123") {
            setIsWorkerMode(true);
            alert("Worker mode enabled.");
        } else if (password !== null) {
            alert("Incorrect password.");
        }
    };

    const handleWorkerLogout = () => {
        setIsWorkerMode(false);
        alert("Worker mode disabled.");
    };

    return (
        <section className="recent-works" id="works">
            <div className="section-header">
                <h2>Our Recent Works</h2>
                <div className="underline"></div>
                {selectedCategory && <h3 style={{ marginTop: '10px', color: '#666' }}>&mdash; {selectedCategory} &mdash;</h3>}
            </div>

            {/* Category View */}
            {!selectedCategory && (
                <div className="category-view container">
                    <div className="category-grid">
                        {CATEGORIES.map(cat => (
                            <div className="category-card" key={cat} onClick={() => setSelectedCategory(cat)}>
                                <span className="category-icon">
                                    {cat === "Modular Kitchen" && "🍳"}
                                    {cat === "Interior Works" && "🛋"}
                                    {cat === "Doors" && "🚪"}
                                    {cat === "Window" && "🪟"}
                                </span>
                                <h3>{cat}</h3>
                                <p>{worksData[cat]?.length || 0} items</p>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* Gallery View */}
            {selectedCategory && (
                <div className="gallery-view">
                    <div className="container back-btn-container">
                        <button className="back-btn" onClick={() => setSelectedCategory(null)}>
                            &larr; Back to Categories
                        </button>
                    </div>

                    {isWorkerMode && (
                        <div className="add-work-container container">
                            <label className="btn-add-work">
                                + Add {selectedCategory} Image
                                <input type="file" accept="image/*" onChange={handleImageUpload} style={{ display: 'none' }} />
                            </label>
                        </div>
                    )}

                    <div className="works-grid container">
                        {worksData[selectedCategory]?.length > 0 ? (
                            worksData[selectedCategory].map((work) => (
                                <div className="work-item" key={work.id}>
                                    <img src={work.src} alt={work.alt} />
                                    {isWorkerMode && (
                                        <button
                                            className="delete-btn"
                                            onClick={(e) => handleDelete(work.id, e)}
                                            title="Delete Image"
                                        >
                                            &times;
                                        </button>
                                    )}
                                </div>
                            ))
                        ) : (
                            <p style={{ textAlign: 'center', width: '100%', color: '#999', gridColumn: '1/-1' }}>
                                No images in this category yet.
                            </p>
                        )}
                    </div>
                </div>
            )}

            <div className="view-more-container">
                <div style={{ marginTop: '20px' }}>
                    {!isWorkerMode ? (
                        <button
                            onClick={handleWorkerLogin}
                            style={{ background: 'none', border: 'none', color: '#999', cursor: 'pointer', fontSize: '0.8rem' }}
                        >
                            Worker Login 🔒
                        </button>
                    ) : (
                        <button
                            onClick={handleWorkerLogout}
                            style={{ background: 'none', border: 'none', color: '#d32f2f', cursor: 'pointer', fontSize: '0.9rem', fontWeight: 'bold' }}
                        >
                            Logout 🔓
                        </button>
                    )}
                </div>
            </div>
        </section>
    );
};

export default RecentWorks;
