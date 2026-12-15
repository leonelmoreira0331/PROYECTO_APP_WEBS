const productionBackendUrl = "https://proyecto-app-webs-1.onrender.com/senas"
const configuredBackendUrl = import.meta.env.VITE_BACKEND_URL
const pointsToLocalhost =
    configuredBackendUrl?.startsWith("http://localhost:") ||
    configuredBackendUrl?.startsWith("http://127.0.0.1:")

export const API_BASE_URL =
    import.meta.env.PROD && (!configuredBackendUrl || pointsToLocalhost)
        ? productionBackendUrl
        : configuredBackendUrl || "http://localhost:3000/senas"
