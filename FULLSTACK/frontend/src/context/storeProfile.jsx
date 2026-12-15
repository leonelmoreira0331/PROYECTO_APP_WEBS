import { create } from "zustand"
import axios from "axios"
import storeAuth from "./storeAuth"

const getAuthHeaders = () => {
    const token = storeAuth.getState().token


    return {
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
        }
    }
}

const storeProfile = create((set) => ({

    user: null,

    clearUser: () => set({ user: null }),

    // Consultar perfil
    profile: async () => {
        try {
            const url = `${import.meta.env.VITE_BACKEND_URL}/perfil`

            const respuesta = await axios.get(
                url,
                getAuthHeaders()
            )

            set({ user: respuesta.data })

        } catch (error) {
            console.error("Error al consultar perfil:", error)
        }
    },

   // Actualizar datos personales
    updateProfile: async (datos) => {
        try {
            const url = `${import.meta.env.VITE_BACKEND_URL}/perfil`

            const respuesta = await axios.put(
                url,
                datos,
                getAuthHeaders()
            )

            set({ user: respuesta.data.usuario })

            return {
                success: true,
                msg: respuesta.data.msg
            }

        } catch (error) {
            return {
                success: false,
                msg: error.response?.data?.msg ||
                    "No se pudo actualizar el perfil."
            }
        }
    },

    // Cambiar contraseña
    changePassword: async (datos) => {
    try {
        const url = `${import.meta.env.VITE_BACKEND_URL}/perfil/password`

        const respuesta = await axios.put(
            url,
            datos,
            getAuthHeaders()
        )

        return {
            success: true,
            msg: respuesta.data.msg
        }

    } catch (error) {

        console.error(
            "Error al cambiar contraseña:",
            error.response?.status,
            error.response?.data?.msg || error.message
        )

        return {
            success: false,
            msg: error.response?.data?.msg ||
                "No se pudo conectar con el servidor."
        }
    }
}

}))

export default storeProfile