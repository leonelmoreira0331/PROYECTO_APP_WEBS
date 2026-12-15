import storeProfile from "../../context/storeProfile"

export const CardProfile = () => {

    const { user } = storeProfile()

    return (

        <div className="bg-white border border-slate-200 h-auto p-6 flex flex-col items-center shadow-sm rounded-2xl gap-4">

            <h2 className="font-bold text-2xl text-[#1F4E5F]">
                Mi perfil
            </h2>

            {/* Imagen del usuario */}
            <div className="relative">

                <img
                    src="https://cdn-icons-png.flaticon.com/512/4715/4715329.png"
                    alt="Imagen de perfil"
                    className="m-auto rounded-full border-2 border-gray-300"
                    width={120}
                    height={120}
                />

            </div>

            {/* Nombre completo */}
            <h3 className="text-xl font-bold text-[#1F4E5F]">
                {user?.nombre} {user?.apellido}
            </h3>

            <span className="bg-[#E8F1F4] text-[#1F4E5F] px-4 py-1 rounded-full text-sm">
                {user?.rol || "Usuario"}
            </span>

            <hr className="w-full border-gray-200" />

            {/* Nombre */}
            <div className="self-start">
                <b>Nombre:</b>
                <p className="inline-block ml-3">
                    {user?.nombre}
                </p>
            </div>

            {/* Apellido */}
            <div className="self-start">
                <b>Apellido:</b>
                <p className="inline-block ml-3">
                    {user?.apellido}
                </p>
            </div>

            {/* Cédula */}
            <div className="self-start">
                <b>Cédula:</b>
                <p className="inline-block ml-3">
                    {user?.cedula}
                </p>
            </div>

            {/* Celular */}
            <div className="self-start">
                <b>Celular:</b>
                <p className="inline-block ml-3">
                    {user?.celular}
                </p>
            </div>

            {/* Correo */}
            <div className="self-start">
                <b>Correo:</b>
                <p className="inline-block ml-3">
                    {user?.email}
                </p>
            </div>

            {/* Fecha de nacimiento */}
            <div className="self-start">
                <b>Fecha de nacimiento:</b>
                <p className="inline-block ml-3">
                    {user?.fecha_nacimiento?.slice(0, 10)}
                </p>
            </div>

            {/* Edad */}
            <div className="self-start">
                <b>Edad:</b>
                <p className="inline-block ml-3">
                    {user?.edad ?? ""} años
                </p>
            </div>

        </div>
    )
}