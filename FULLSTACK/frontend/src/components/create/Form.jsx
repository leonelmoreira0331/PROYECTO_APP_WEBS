/* eslint-disable react/prop-types */
import { useState, useEffect } from "react"
import { useForm } from "react-hook-form"
import { ToastContainer } from "react-toastify"
import { useFetch } from "../../Hooks/UseFetch.js"
import storeAuth from "../../context/storeAuth"

const input = "block w-full rounded-lg border border-gray-300 py-2 px-3 text-gray-700 focus:outline-none focus:border-[#1F4E5F]"

const Campo = ({ label, error, children }) => (
    <label className="block mb-4 font-semibold text-gray-700">
        {label}
        {children}
        {error && <span className="text-sm font-normal text-red-700">{error.message}</span>}
    </label>
)

export const Form = () => {
    const [vista, setVista] = useState(null)
    const { register, handleSubmit, reset, watch, formState: { errors } } = useForm()
    const { fetchDataBackend, loading } = useFetch()
    const { token } = storeAuth()
    const archivo = watch("avatar")?.[0]

    useEffect(() => {
        if (!archivo) return setVista(null)
        const url = URL.createObjectURL(archivo)
        setVista(url)
        return () => URL.revokeObjectURL(url)
    }, [archivo])

    const registrarUsuario = async ({ avatar, ...datos }) => {
        const formData = new FormData()
        Object.entries(datos).forEach(([clave, valor]) => formData.append(clave, valor))
        if (avatar?.[0]) formData.append("avatar", avatar[0])

        const respuesta = await fetchDataBackend(
            `${import.meta.env.VITE_BACKEND_URL}/usuarios`,
            formData,
            "POST",
            { "Content-Type": "multipart/form-data", Authorization: `Bearer ${token}` }
        )
        if (respuesta) reset()
    }

    const obligatorio = { required: "Este campo es obligatorio" }
    const diezDigitos = { ...obligatorio, pattern: { value: /^\d{10}$/, message: "Debe tener 10 dígitos" } }

    return (
        <form onSubmit={handleSubmit(registrarUsuario)} className="max-w-3xl">
            <ToastContainer />

            <fieldset className="grid md:grid-cols-2 gap-x-4">
                <legend className="text-xl font-bold text-[#1F4E5F] mb-3">Datos del estudiante</legend>
                <Campo label="Nombre" error={errors.nombre}>
                    <input className={input} {...register("nombre", obligatorio)} />
                </Campo>
                <Campo label="Apellido" error={errors.apellido}>
                    <input className={input} {...register("apellido", obligatorio)} />
                </Campo>
                <Campo label="Cédula" error={errors.cedula}>
                    <input className={input} inputMode="numeric" {...register("cedula", diezDigitos)} />
                </Campo>
                <Campo label="Celular" error={errors.celular}>
                    <input className={input} inputMode="tel" {...register("celular", diezDigitos)} />
                </Campo>
                <Campo label="Correo electrónico" error={errors.email}>
                    <input className={input} type="email" {...register("email", obligatorio)} />
                </Campo>
                <Campo label="Fecha de nacimiento" error={errors.fecha_nacimiento}>
                    <input className={input} type="date" {...register("fecha_nacimiento", obligatorio)} />
                </Campo>
            </fieldset>

            <fieldset className="grid md:grid-cols-2 gap-x-4 mt-3">
                <legend className="text-xl font-bold text-[#1F4E5F] mb-3">Aprendizaje de señas</legend>
                <Campo label="Nivel de lengua de señas">
                    <select className={input} {...register("nivel_señas")}>
                        <option value="básico">Básico</option>
                        <option value="intermedio">Intermedio</option>
                        <option value="avanzado">Avanzado</option>
                    </select>
                </Campo>
                <Campo label="Mano dominante para señar">
                    <select className={input} {...register("mano_dominante")}>
                        <option value="derecha">Derecha</option>
                        <option value="izquierda">Izquierda</option>
                    </select>
                </Campo>
                <Campo label="Foto del estudiante (máx. 5 MB)">
                    <input className={input} type="file" accept="image/*" {...register("avatar")} />
                </Campo>
                {vista && <img src={vista} alt="Vista previa de la foto" className="w-24 h-24 object-cover rounded-full" />}
                <Campo label="Observación">
                    <textarea className={input} placeholder="Objetivos o necesidades de aprendizaje" {...register("observacion")} />
                </Campo>
            </fieldset>

            <button disabled={loading} className="w-full bg-[#1F4E5F] text-white font-bold py-3 rounded-lg hover:bg-[#183D4A] disabled:opacity-50">
                {loading ? "Registrando..." : "Registrar usuario"}
            </button>
        </form>
    )
}