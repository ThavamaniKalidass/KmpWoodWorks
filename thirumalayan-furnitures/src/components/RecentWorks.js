import React, { useState, useEffect } from 'react';
import { saveAs } from 'file-saver';

import './RecentWorks.css';
import w1 from '../assets/work1.jpg';
import w2 from '../assets/work2.jpg';
import w3 from '../assets/work3.jpg';
import w4 from '../assets/work4.jpg';
import w5 from '../assets/work5.jpg';
import w6 from '../assets/work6.jpg';

const RecentWorks = () => {
    const CATEGORIES = ["Modular Kitchen", "TV Showcase", "Cupboard", "Wood Door", "PVC Door", "Window"];
    const [worksData, setWorksData] = useState({
        "Modular Kitchen": [],
        "Showcase": [],
        "Cupboard": [],
        "Wood Door": [],
        "PVC Door": [],
        "Window": []
    });
    const [selectedCategory, setSelectedCategory] = useState(null);
    const [isWorkerMode, setIsWorkerMode] = useState(false);
    const [fullscreenImage, setFullscreenImage] = useState(null);

    // Fetch data from backend
    const fetchWorks = async () => {
        try {
            const response = await fetch('http://10.38.103.34:5000/api/works');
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
                const response = await fetch('http://10.38.103.34:5000/api/works', {
                    method: 'POST',
                    body: formData
                });

                if (response.ok) {
                    fetchWorks(); // Refresh data
                } else {
                    alert('Failed to upload image.');
                }
            } catch (error) {
                console.error('Error uploading image:', error);
                alert('Error uploading image.');
            }
        }
    };

    const handleDelete = async (id, e) => {
        e.stopPropagation();
        const confirmDelete = window.confirm("Are you sure you want to delete this image?");
        if (confirmDelete && selectedCategory) {
            try {
                const response = await fetch(`http://10.38.103.34:5000/api/works/${id}`, {
                    method: 'DELETE'
                });

                if (response.ok) {
                    fetchWorks(); // Refresh data
                } else {
                    alert('Failed to delete image.');
                }
            } catch (error) {
                console.error('Error deleting image:', error);
                alert('Error deleting image.');
            }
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

    const [showVisitorLog, setShowVisitorLog] = useState(false);
    const [visitorLogs, setVisitorLogs] = useState([]);

    const fetchVisitorLogs = async () => {
        try {
            const response = await fetch('http://10.38.103.34:5000/api/admin/visits');
            if (response.ok) {
                const data = await response.json();
                setVisitorLogs(data);
                setShowVisitorLog(true);
            } else {
                alert(`Server Error: ${response.status}`);
            }
        } catch (error) {
            console.error('Error fetching logs:', error);
            alert(`Failed to fetch logs: ${error.message}`);
        }
    };

    const closeVisitorLog = () => setShowVisitorLog(false);

    const handleDownload = async (imageUrl, e) => {
        e.stopPropagation(); // Prevent opening modal if applicable
        try {
            const response = await fetch(imageUrl);
            const blob = await response.blob();
            const filename = imageUrl.split('/').pop();
            saveAs(blob, filename);
        } catch (error) {
            console.error("Download failed", error);
            alert("Failed to download image.");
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
                                {cat === "Wood Door" && <img src={w3} alt="Wood Door" className="category-image" />}
                                {cat === "PVC Door" && <img src={w5} alt="PVC Door" className="category-image" />}
                                {cat === "Window" && <img src={w6} alt="Window" className="category-image" />}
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
                                <div className="work-item" key={work.id} onClick={() => handleFullView(work.src)} style={{ cursor: 'pointer' }}>
                                    <img src={work.src} alt={work.alt} />
                                    <button
                                        className="download-icon-btn"
                                        onClick={(e) => handleDownload(work.src, e)}
                                        title="Download Image"
                                    >
                                        ⬇️
                                    </button>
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
                    {isWorkerMode && (
                        <button
                            onClick={fetchVisitorLogs}
                            style={{ marginLeft: '15px', background: '#333', color: 'white', border: 'none', padding: '5px 10px', borderRadius: '5px', cursor: 'pointer', fontSize: '0.8rem' }}
                        >
                            View Visitors 👁️
                        </button>
                    )}
                </div>
            </div>
            {/* Visitor Log Modal */}
            {console.log(showVisitorLog)}
            {showVisitorLog && (
                <div className="visitor-log-overlay" onClick={closeVisitorLog}>
                    <div className="visitor-log-modal" onClick={e => e.stopPropagation()}>
                        <div className="log-header">
                            <h3>Visitor History 🌍</h3>
                            <button className="close-log-btn" onClick={closeVisitorLog}>&times;</button>
                        </div>
                        <div className="log-table-wrapper">
                            <table className="log-table">
                                <thead>
                                    <tr>
                                        <th>Time</th>
                                        <th>Location</th>
                                        <th>Device</th>
                                        <th>IP</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {visitorLogs.map(log => (
                                        <tr key={log.id}>
                                            <td>{new Date(log.visit_time).toLocaleString()}</td>
                                            <td>{log.location}</td>
                                            <td className="device-cell" title={log.device}>
                                                {log.device.includes('Mobile') ? '📱 Mobile' : '💻 Desktop/Other'}
                                            </td>
                                            <td>{log.ip_address}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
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
