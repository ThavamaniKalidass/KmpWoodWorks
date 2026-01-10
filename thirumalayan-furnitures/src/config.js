const getApiBaseUrl = () => {
    const hostname = window.location.hostname;
    // Assuming the backend is running on port 5000 on the same host
    return `http://${hostname}:5000`;
};

export const API_BASE_URL = getApiBaseUrl();
