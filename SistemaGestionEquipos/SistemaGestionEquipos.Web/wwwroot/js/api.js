const API_URL = "https://localhost:7146/api";

async function apiRequest(endpoint, method = "GET", data = null) {

    const options = {
        method: method
    };

    if (data !== null) {
        options.headers = {
            "Content-Type": "application/json"
        };

        options.body = JSON.stringify(data);
    }

    const response = await fetch(`${API_URL}/${endpoint}`, options);

    if (!response.ok) {
        throw new Error(`Error de la API: ${response.status}`);
    }

    const text = await response.text();

    return text ? JSON.parse(text) : null;
}