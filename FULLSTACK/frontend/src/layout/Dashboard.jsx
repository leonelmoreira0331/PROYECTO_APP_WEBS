import { Link, Outlet, useLocation, useNavigate } from 'react-router'
import storeAuth from '../context/storeAuth'
import storeProfile from '../context/storeProfile'

const Dashboard = () => {
    const location = useLocation()
    const navigate = useNavigate()
    const urlActual = location.pathname

    const { clearToken } = storeAuth()
    const { user, clearUser } = storeProfile()

    const handleLogout = () => {
        clearToken()
        clearUser()
        navigate('/login')
    }

    return (
        <div className='md:flex md:min-h-screen'>

            {/* Menú de navegación lateral */}
            <div className='md:w-1/5 px-5 py-6 bg-slate-900'>

                <h2 className='text-3xl font-bold text-center text-white'>
                    SEÑAS
                </h2>

                <img
                    src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
                    alt="perfil"
                    className="m-auto mt-6 p-1 border-2 border-slate-500 rounded-full"
                    width={110}
                    height={110}
                />

                <p className='text-slate-300 text-center mt-4 mb-1 text-sm'>
                    <span className='bg-green-500 w-2.5 h-2.5 inline-block rounded-full mr-2'></span>
                    {user?.nombre || 'Usuario'}
                </p>

                <p className='text-slate-400 text-center mb-4 text-xs capitalize'>
                    Rol: {user?.rol || 'usuario'}
                </p>

                <hr className="mt-4 border-slate-700" />

                <ul className="mt-5 space-y-2">
                    <li className="text-center">
                        <Link
                            to='/dashboard'
                            className={`${urlActual === '/dashboard' ? 'text-white bg-indigo-600' : 'text-slate-400 hover:text-white'} text-base block py-2 px-3 rounded-md`}
                        >
                            Inicio
                        </Link>
                    </li>

                    <li className="text-center">
                        <Link
                            to='/dashboard/profile'
                            className={`${urlActual === '/dashboard/profile' ? 'text-white bg-indigo-600' : 'text-slate-400 hover:text-white'} text-base block py-2 px-3 rounded-md`}
                        >
                            Perfil
                        </Link>
                    </li>

                    <li className="text-center">
                        <Link
                            to='/dashboard/list'
                            className={`${urlActual === '/dashboard/list' ? 'text-white bg-indigo-600' : 'text-slate-400 hover:text-white'} text-base block py-2 px-3 rounded-md`}
                        >
                            Lecciones
                        </Link>
                    </li>

                    {user?.rol === 'admin' && (
                    <li className="text-center">
                        <Link
                            to='/dashboard/create'
                            className={`${urlActual === '/dashboard/create' ? 'text-white bg-indigo-600' : 'text-slate-400 hover:text-white'} text-base block py-2 px-3 rounded-md`}
                        >
                            Registrar usuario
                        </Link>
                    </li>
                    )}

                    <li className="text-center">
                        <Link
                            to='/dashboard/chat'
                            className={`${urlActual === '/dashboard/chat' ? 'text-white bg-indigo-600' : 'text-slate-400 hover:text-white'} text-base block py-2 px-3 rounded-md`}
                        >
                            Chat
                        </Link>
                    </li>
                </ul>
            </div>

            {/* Contenedor derecho */}
            <div className='flex-1 flex flex-col justify-between h-screen bg-gray-100'>

                {/* Barra superior */}
                <div className='flex md:justify-end items-center gap-4 justify-center py-2.5 px-6 bg-slate-900'>

                    <div className='text-sm font-medium text-slate-100'>
                        {user?.nombre ? `${user.nombre} ${user.apellido || ''}` : 'Usuario'}
                    </div>

                    <img
                        src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
                        alt="usuario"
                        className="border-2 border-slate-500 rounded-full"
                        width={40}
                        height={40}
                    />

                    <button
                        type="button"
                        onClick={handleLogout}
                        className="text-white text-sm hover:bg-red-700 bg-red-600 px-4 py-1.5 rounded-lg"
                    >
                        Salir
                    </button>
                </div>

                {/* Contenido dinámico */}
                <div className='overflow-y-scroll p-8 flex-1'>
                    <Outlet />
                </div>

                {/* Footer */}
                <div className='h-12 bg-slate-900'>
                    <p className='text-center text-slate-300 text-sm leading-[3rem]'>
                        SEÑAS - Todos los derechos reservados
                    </p>
                </div>

            </div>
        </div>
    )
}

export default Dashboard