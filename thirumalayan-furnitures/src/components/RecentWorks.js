import React, { useState, useEffect } from 'react';
import { API_BASE_URL } from '../config';
import { saveAs } from 'file-saver';
import './RecentWorks.css';
import w1 from '../assets/work1.jpg';
import w2 from '../assets/work2.jpg';
import w3 from '../assets/work3.jpg';
import w4 from '../assets/work4.jpg';
import w5 from '../assets/work5.jpg';
import w6 from '../assets/work6.jpg';

const RecentWorks = () => {
    const CATEGORIES = ["Modular Kitchen", "TV Showcase", "Cupboard", "Wood Works", "PVC Works", "Aluminium Works"];
    const [worksData, setWorksData] = useState({
        "Modular Kitchen": [],
        "Showcase": [],
        "Cupboard": [],
        "Wood Door": [],
        "Wood Window": [],
        "PVC Works": [],
        "Aluminium Works": []
    });
    const [selectedCategory, setSelectedCategory] = useState(null);
    const [fullscreenImage, setFullscreenImage] = useState(null);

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

    const handleDownload = async (imageUrl, e) => {
        e.stopPropagation();
        try {
            const response = await fetch(imageUrl);
            const blob = await response.blob();
            const filename = imageUrl.split('/').pop();
            saveAs(blob, filename);
        } catch (error) {
            console.error("Download failed", error);
        }
    };

    const handleFullView = (imageUrl) => {
        setFullscreenImage(imageUrl);
    };

    const closeFullView = () => {
        setFullscreenImage(null);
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
                                {cat === "Modular Kitchen" && <img src={w1} alt="Modular Kitchen" className="category-image" />}
                                {cat === "TV Showcase" && <img src={w2} alt="Showcase" className="category-image" />}
                                {cat === "Cupboard" && <img src={w4} alt="Cupboard" className="category-image" />}
                                {cat === "Wood Works" && <img src={w3} alt="Wood Works" className="category-image" />}
                                {cat === "PVC Works" && <img src={w5} alt="PVC Works" className="category-image" />}
                                {cat === "Aluminium Works" && <img src={w6} alt="Aluminium Works" className="category-image" />}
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

                    {selectedCategory === "Wood Works" ? (
                        <div className="category-view container" style={{ marginTop: '0' }}>
                            <div className="category-grid">
                                <div className="category-card" onClick={() => setSelectedCategory("Wood Door")}>
                                    <img src={w3} alt="Wood Door" className="category-image" />
                                    <h3>Wood Door</h3>
                                    <p>{worksData["Wood Door"]?.length || 0} items</p>
                                </div>
                                <div className="category-card" onClick={() => setSelectedCategory("Wood Window")}>
                                    <img src={w6} alt="Wood Window" className="category-image" />
                                    <h3>Wood Window</h3>
                                    <p>{worksData["Wood Window"]?.length || 0} items</p>
                                </div>
                            </div>
                        </div>
                    ) : (
                        <div className="works-grid container">
                            {worksData[selectedCategory]?.length > 0 ? (
                                worksData[selectedCategory].map((work) => (
                                    <div className="work-item" key={work.id} onClick={() => handleFullView(work.src)} style={{ cursor: 'pointer' }}>
                                        <img src={work.src} alt={work.alt} />
                                        <button
                                            className="download-icon-btn"
                                            onClick={(e) => handleDownload(work.src, e)}
                                            title="Download Image"
                                        >
                                            ⬇️
                                        </button>
                                    </div>
                                ))
                            ) : (
                                <p style={{ textAlign: 'center', width: '100%', color: '#999', gridColumn: '1/-1' }}>
                                    No images in this category yet.
                                </p>
                            )}
                        </div>
                    )}
                </div>
            )}

            {/* Fullscreen Image Modal */}
            {fullscreenImage && (
                <div className="fullscreen-overlay" onClick={closeFullView}>
                    <div className="fullscreen-content" onClick={e => e.stopPropagation()}>
                        <img src={fullscreenImage} alt="Full View" />
                        <button className="close-fullscreen-btn" onClick={closeFullView}>&times;</button>
                    </div>
                </div>
            )}
        </section>
    );
};

export default RecentWorks;
