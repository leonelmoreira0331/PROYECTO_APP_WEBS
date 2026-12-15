import { useState } from "react"
import { MdVisibility, MdVisibilityOff } from "react-icons/md"
import { Link } from "react-router"

import { useForm } from 'react-hook-form'
import { ToastContainer } from "react-toastify"
import { useFetch } from "../Hooks/UseFetch.js"
import { API_BASE_URL } from "../config/api.js"


export const Register = () => {

    const [showPassword, setShowPassword] = useState(false)

    const { register, handleSubmit, formState: { errors } } = useForm()
    const { fetchDataBackend, loading } = useFetch()

    const registerUser = async (dataForm) => {
        const url = `${API_BASE_URL}/register`
        await fetchDataBackend(url, dataForm, "POST")
    }

    return (
        <div className="flex flex-col sm:flex-row h-screen">

            <ToastContainer />

            <div className="w-full sm:w-1/2 h-screen bg-white flex justify-center items-center overflow-y-auto py-6">


                <div className="md:w-4/5 sm:w-full">

                    <h1 className="text-3xl font-semibold mb-2 text-center uppercase text-[#1b2540]">Bienvenido(a)</h1>

                    <small className="text-[#b1561] block my-4 text-sm">Por favor ingresa tus datos</small>

                    {/* Formulario */}
                    <form onSubmit={handleSubmit(registerUser)}>

                        {/* Campo nombre */}
                        <div className="mb-3">
                            <label className="mb-2 block text-sm font-semibold">Nombre</label>
                            <input
                                type="text"
                                placeholder="Ingresa tu nombre"
                                className="block w-full rounded-md border border-gray-300 py-1 px-1.5 text-gray-500"
                                {...register("nombre", { required: "El nombre es obligatorio" })}
                            />
                            {errors.nombre && <p className="text-red-800">{errors.nombre.message}</p>}
                        </div>


                        {/* Campo apellido */}
                        <div className="mb-3">
                            <label className="mb-2 block text-sm font-semibold">Apellido</label>
                            <input
                                type="text"
                                placeholder="Ingresa tu apellido"
                                className="block w-full rounded-md border border-gray-300 py-1 px-1.5 text-gray-500"
                                {...register("apellido", { required: "El apellido es obligatorio" })}
                            />
                            {errors.apellido && <p className="text-red-800">{errors.apellido.message}</p>}
                        </div>


                        {/* Campo F_nacimiento */}
                        <div className="mb-3">
                            <label className="mb-2 block text-sm font-semibold">Fecha de nacimiento</label>
                            <input
                                type="date"
                                className="block w-full rounded-md border border-gray-300 py-1 px-1.5 text-gray-500"
                                {...register("fecha_nacimiento", { required: "La fecha de nacimiento es obligatoria" })}
                            />
                            {errors.fecha_nacimiento && <p className="text-red-800">{errors.fecha_nacimiento.message}</p>}
                        </div>


                        {/* Campo edad */}
                        <div className="mb-3">
                            <label className="mb-2 block text-sm font-semibold">Edad</label>
                            <input
                                type="text"
                                inputMode="tel"
                                placeholder="Ingresa tu edad"
                                className="block w-full rounded-md border border-gray-300 py-1 px-1.5 text-gray-500"
                                {...register("edad", { required: "La edad es obligatoria" })}
                            />
                            {errors.edad && <p className="text-red-800">{errors.edad.message}</p>}
                        </div>


                        {/* Campo cedula */}
                        <div className="mb-3">
                            <label className="mb-2 block text-sm font-semibold">Cedula</label>
                            <input
                                type="text"
                                inputMode="tel"
                                placeholder="Ingresa tu numero de cedula"
                                className="block w-full rounded-md border border-gray-300 py-1 px-1.5 text-gray-500"
                                {...register("cedula", {
                                    required: "La cédula es obligatoria",
                                    pattern: { value: /^\d{10}$/, message: "La cédula debe tener 10 dígitos" }
                                })}
                            />
                            {errors.cedula && <p className="text-red-800">{errors.cedula.message}</p>}
                        </div>


                        {/* Campo celular */}
                        <div className="mb-3">
                            <label className="mb-2 block text-sm font-semibold">Celular</label>
                            <input
                                type="text"
                                inputMode="tel"
                                placeholder="Ingresa tu numero de celular"
                                className="block w-full rounded-md border border-gray-300 py-1 px-1.5 text-gray-500"
                                {...register("celular", {
                                    required: "El celular es obligatorio",
                                    pattern: { value: /^\d{10}$/, message: "El celular debe tener 10 dígitos" }
                                })}
                            />
                            {errors.celular && <p className="text-red-800">{errors.celular.message}</p>}
                        </div>


                        {/* Campo correo electrónico */}
                        <div className="mb-3">
                            <label className="mb-2 block text-sm font-semibold">Correo electrónico</label>
                            <input
                                type="email"
                                placeholder="Ingresa tu correo electrónico"
                                className="block w-full rounded-md border border-gray-300 py-1 px-1.5 text-gray-500"
                                {...register("email", { required: "El email es obligatorio" })}
                            />
                            {errors.email && <p className="text-red-800">{errors.email.message}</p>}
                        </div>


                        {/* Campo Contraseña */}
                        <div className="mb-3">
                            <label className="block text-sm font-semibold mb-1">Contraseña</label>

                            <div className="relative">
                                <input
                                    type={showPassword ? "text" : "password"}
                                    placeholder="************"
                                    className="w-full rounded-md border border-gray-300 px-3 py-2 pr-10"
                                    {...register("contraseña", {
                                        required: "La contraseña es obligatoria",
                                        minLength: { value: 9, message: "La contraseña debe tener mínimo 9 caracteres" }
                                    })}
                                />

                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute inset-y-0 right-3 flex items-center text-gray-500 hover:text-gray-700"
                                    aria-label={showPassword ? "Ocultar contraseña" : "Mostrar contraseña"}
                                >
                                    {showPassword ? <MdVisibilityOff size={20} /> : <MdVisibility size={20} />}
                                </button>
                            </div>
                            {errors.contraseña && <p className="text-red-800">{errors.contraseña.message}</p>}
                        </div>


                        {/* Botón Register */}
                        <div className="mb-3">
                            <button
                                className="bg-gray-500 text-slate-300 border py-2 w-full rounded-xl mt-5 hover:scale-105 duration-300 hover:bg-gray-900 hover:text-white"
                                disabled={loading}
                            >
                                {loading ? "Registrando..." : "Registrarse"}
                            </button>
                        </div>

                    </form>


                    {/* Enlace para iniciar sesión si ya tiene una cuenta */}
                    <div className="mt-3 text-sm flex justify-between items-center">
                        <p>¿Ya posees una cuenta?</p>
                        <Link
                            to="/login"
                            className="py-2 px-5 bg-[#cfe0ff] text-[#1b2540] border rounded-xl hover:scale-110 duration-300 hover:bg-[#1b2540] hover:text-white"
                        >
                            Iniciar sesión
                        </Link>
                    </div>

                </div>

            </div>

            {/* Imagen */}
            <div className="w-full sm:w-1/2 h-1/3 sm:h-screen bg-[url('/public/images/registro-senas-ia.jpg')] bg-no-repeat bg-cover bg-center sm:block hidden">
            </div>

        </div>
    )
}