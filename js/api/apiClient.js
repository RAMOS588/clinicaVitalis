const BASE_URL = "https://clinica-5c0f.onrender.com";

const MAPA_IMAGENES = {
    traumatologia: "https://images.pexels.com/photos/7089401/pexels-photo-7089401.jpeg?auto=compress&cs=tinysrgb&w=800",
    pediatria: "https://images.pexels.com/photos/7089020/pexels-photo-7089020.jpeg?auto=compress&cs=tinysrgb&w=800",
    general: "https://images.pexels.com/photos/4021775/pexels-photo-4021775.jpeg?auto=compress&cs=tinysrgb&w=800",
    laboratorio: "https://images.pexels.com/photos/3735709/pexels-photo-3735709.jpeg?auto=compress&cs=tinysrgb&w=800",
    chequeo: "https://images.pexels.com/photos/4386466/pexels-photo-4386466.jpeg?auto=compress&cs=tinysrgb&w=800",
    lipidico: "https://images.pexels.com/photos/3825586/pexels-photo-3825586.jpeg?auto=compress&cs=tinysrgb&w=800",
    medico: "https://images.pexels.com/photos/5452293/pexels-photo-5452293.jpeg?auto=compress&cs=tinysrgb&w=800",
    default: "https://images.pexels.com/photos/263402/pexels-photo-263402.jpeg?auto=compress&cs=tinysrgb&w=800"
};

function reemplazarImagenesRotas(data) {
    const jsonLimpio = JSON.stringify(data).replace(/https?:\/\/cdn\.vitalis\.pe\/[^"'\s]+/gi, (url) => {
        const u = url.toLowerCase();
        const clave = Object.keys(MAPA_IMAGENES).find((k) => k !== "default" && u.includes(k));
        return MAPA_IMAGENES[clave || "default"];
    });
    return JSON.parse(jsonLimpio);
}

/**
 * Realiza una petición HTTP a la API.
 * @param {string} endpoint - Ruta relativa, ej: "/api/productos"
 * @param {object} options - Opciones de fetch (method, body, headers)
 * @returns {Promise<any>} - Datos JSON de la respuesta
 */
export async function apiFetch(endpoint, options = {}) {
    const url = `${BASE_URL}${endpoint}`;

    const config = {
        method: options.method || "GET",
        headers: {
            "Content-Type": "application/json",
            ...(options.headers || {})
        },
        ...options
    };

    try {
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 15000);
        config.signal = controller.signal;

        const response = await fetch(url, config);
        clearTimeout(timeoutId);

        if (!response.ok) {
            let mensaje = `Error ${response.status}`;

            try {
                const errorJson = await response.json();
                mensaje = errorJson.mensaje || errorJson.error || errorJson.detail || errorJson.title || mensaje;
            } catch {
                // La respuesta no era JSON
            }

            if (response.status === 404) {
                throw new Error(`Recurso no encontrado: ${mensaje}`);
            }
            if (response.status === 400) {
                throw new Error(`Solicitud inválida: ${mensaje}`);
            }
            if (response.status >= 500) {
                throw new Error(mensaje === `Error ${response.status}`
                    ? "El servidor presentó un problema. Intenta más tarde."
                    : mensaje);
            }

            throw new Error(mensaje);
        }

        const data = await response.json();
        return reemplazarImagenesRotas(data);

    } catch (error) {
        if (error.name === "AbortError") {
            throw new Error("La solicitud tardó demasiado. Verifica tu conexión.");
        }
        if (error.message === "Failed to fetch") {
            throw new Error("No se pudo conectar con el servidor. Revisa tu conexión a internet.");
        }
        throw error;
    }
}