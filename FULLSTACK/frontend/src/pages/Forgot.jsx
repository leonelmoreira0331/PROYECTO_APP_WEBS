import { useState } from "react";
import { Link } from "react-router";
import { API_BASE_URL } from "../config/api.js"

export const Forgot = () => {

    const [email, setEmail] = useState("");
    const [mensaje, setMensaje] = useState("");
    const [error, setError] = useState("");
    const [cargando, setCargando] = useState(false);

    // Recuperar contraseña
    const recuperarPassword = async (e) => {
        e.preventDefault();

        setMensaje("");
        setError("");
        setCargando(true);

        try {
            const respuesta = await fetch(
                `${API_BASE_URL}/forgot-password`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({ email: email.trim() })
                }
            );

            const datos = await respuesta.json();

            if (!respuesta.ok) {
                throw new Error(datos.msg);
            }

            setMensaje(datos.msg);
            setEmail("");

        } catch (error) {
            setError(
                error.message || "No se pudo enviar el correo"
            );

        } finally {
            setCargando(false);
        }
    };

    return (

        <div className="flex flex-col sm:flex-row min-h-screen">

            <div className="w-full sm:w-1/2 min-h-screen bg-white flex justify-center items-center px-6">

                <div className="md:w-4/5 w-full">

                    <h1 className="text-3xl font-semibold mb-2 text-center uppercase text-gray-500">
                        ¿Olvidaste tu contraseña?
                    </h1>

                    <small className="text-gray-400 block my-4 text-sm">
                        No te preocupes, ingresa tu correo electrónico
                        para recuperar tu contraseña.
                    </small>

                    {/* Formulario */}
                    <form onSubmit={recuperarPassword}>

                        {/* Campo correo electrónico */}
                        <div className="mb-1">

                            <label htmlFor="email" className="mb-2 block text-sm font-semibold">
                                Correo electrónico
                            </label>

                            <input
                                id="email"
                                type="email"
                                placeholder="Ingresa un correo electrónico válido"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                                autoComplete="email"
                                className="block w-full rounded-md border border-gray-300 py-2 px-3 text-gray-500"
                            />

                        </div>

                        {/* Mensaje de confirmacion */}
                        {mensaje && (
                            <div role="status" className="bg-green-100 text-green-700 p-3 rounded-md mt-3 text-sm">
                                {mensaje}
                            </div>
                        )}

                        {/* Mensaje de error */}
                        {error && (
                            <div role="alert" className="bg-red-100 text-red-700 p-3 rounded-md mt-3 text-sm">
                                {error}
                            </div>
                        )}

                        {/* Boton recuperar contraseña */}
                        <div className="mb-3">

                            <button
                                type="submit"
                                disabled={cargando}
                                className="bg-gray-600 text-slate-300 border py-2 w-full rounded-xl mt-5 hover:bg-gray-900 hover:text-white duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                {cargando
                                    ? "Enviando correo..."
                                    : "Enviar correo"}
                            </button>

                        </div>

                    </form>

                    <div className="mt-5 text-xs border-b-2 py-4" />

                    {/* Enlace para iniciar sesion */}
                    <div className="mt-3 text-sm flex justify-between items-center">

                        <p>¿Ya posees una cuenta?</p>

                        <Link
                            to="/login"
                            className="py-2 px-5 bg-gray-600 text-slate-300 border rounded-xl hover:scale-110 duration-300 hover:bg-gray-900 hover:text-white"
                        >
                            Iniciar sesión
                        </Link>

                    </div>

                </div>

            </div>

            {/* Diseño lateral */}
            <div className="hidden sm:flex sm:w-1/2 min-h-screen bg-gradient-to-br from-indigo-500 to-purple-800 justify-center items-center p-10">

                <div className="text-center text-white">

                    <div className="text-7xl mb-6">
                        🤟
                    </div>

                    <h2 className="text-4xl font-bold mb-4">
                        SEÑAS
                    </h2>

                    <p className="text-xl">
                        Aprendemos juntos, sin barreras.
                    </p>

                </div>

            </div>

        </div>
    );
};