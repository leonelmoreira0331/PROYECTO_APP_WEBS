import { Link } from 'react-router'
import { MdDashboard, MdSignLanguage, MdVideocam } from "react-icons/md";
import { FaRobot, FaUsers, FaHandsHelping, FaFacebook } from "react-icons/fa";
import { FaCommentSms, FaSquareInstagram, FaXTwitter } from "react-icons/fa6";
import { IoBookSharp } from "react-icons/io5";

export const Home = () => {
    return (
        <>
            <header className="container mx-auto h-40 text-center py-4 md:flex justify-between items-center px-4 md:h-15">
                <h1 className='font-bold text-2xl my-2 text-indigo-700'>🤟 SE<span className='text-black'>ÑAS</span></h1>
                <ul className='flex gap-5 justify-center my-4 flex-wrap'>
                    <li><a href="#" className='font-bold hover:text-indigo-700 hover:underline'>Inicio</a></li>
                    <li><a href="#about" className='font-bold hover:text-indigo-700 hover:underline'>Nosotros</a></li>
                    <li><a href="#services" className='font-bold hover:text-indigo-700 hover:underline'>Módulos</a></li>
                    <li><a href="#contact" className='font-bold hover:text-indigo-700 hover:underline'>Contacto</a></li>
                </ul>
                <ul className='flex justify-center items-center gap-5 my-4'>
                    <li>
                        <Link to="/login" className='font-bold text-indigo-700 hover:underline'>Ingresar</Link>
                    </li>
                </ul>
            </header>


            <main className='text-center py-10 px-8 bg-indigo-50 md:text-left md:flex justify-between items-center gap-10 md:py-16'>
                <div>
                    <h1 className='font-lato font-extrabold text-indigo-800 uppercase text-4xl my-4 md:text-6xl'>
                        Aprende Lengua de Señas
                    </h1>

                    <p className='font-bold text-left my-8 md:text-2xl underline'>Impulsado por</p>

                    <p className='text-2xl my-6 font-sans'>
                        Inteligencia artificial, práctica con cámara, chat en tiempo real y mucho más...
                    </p>

                    <Link to="/login" className='block bg-indigo-800 w-40 py-2 mx-auto text-white rounded-2xl text-center sm:mx-0 hover:bg-indigo-700'>
                        Comenzar
                    </Link>
                </div>

                <div className='hidden md:flex justify-center items-center bg-indigo-800 text-white rounded-3xl p-16 text-center'>
                    <div>
                        <div className='text-8xl mb-4'>🤟</div>
                        <p className='text-2xl font-bold'>SEÑAS</p>
                        <p className='text-sm text-indigo-200 mt-2'>Aprendemos juntos, sin barreras</p>
                    </div>
                </div>
            </main>


            <section id="about" className='container mx-auto px-4'>

                <div className='container mx-auto relative mt-6'>
                    <h2 className='font-semibold text-3xl relative z-1 w-50 text-center mx-auto bg-white'>NOSOTROS</h2>
                    <div className='text-indigo-900 border-2 absolute top-1/2 w-full z-0' />
                </div>

                <div className='my-10 flex flex-col gap-10 items-center sm:flex-row sm:justify-around sm:items-center'>

                    <div className='sm:w-1/2 flex justify-center bg-indigo-100 rounded-2xl p-12'>
                        <MdSignLanguage className='text-9xl text-indigo-800' />
                    </div>

                    <div className='px-10 sm:w-1/2'>
                        <p className='my-4'>SEÑAS es una plataforma web interactiva que incluye:</p>
                        <ul className='space-y-4'>
                            <li>
                                <MdDashboard className='inline text-2xl mr-2 text-indigo-700' />
                                Panel de aprendizaje
                            </li>
                            <li>
                                <FaRobot className='inline text-2xl mr-2 text-indigo-700' />
                                Inteligencia artificial
                            </li>
                            <li>
                                <MdVideocam className='inline text-2xl mr-2 text-indigo-700' />
                                Práctica con cámara
                            </li>
                            <li>
                                <FaCommentSms className='inline text-2xl mr-2 text-indigo-700' />
                                Chat en tiempo real
                            </li>
                            <li>
                                <FaUsers className='inline text-2xl mr-2 text-indigo-700' />
                                Gestión de usuarios
                            </li>
                            <li>
                                <IoBookSharp className='inline text-2xl mr-2 text-indigo-700' />
                                Lecciones y diccionario
                            </li>
                            <li>
                                <FaHandsHelping className='inline text-2xl mr-2 text-indigo-700' />
                                Inclusión accesible
                            </li>
                        </ul>
                        <p className='my-4'>Y otras herramientas modernas para aprender a tu propio ritmo</p>
                    </div>

                </div>

            </section>


            <section id="services" className='container mx-auto px-4'>

                <div className='container mx-auto relative mt-6'>
                    <h2 className='font-semibold text-3xl relative z-1 w-50 text-center mx-auto bg-white'>MÓDULOS</h2>
                    <div className='text-indigo-900 border-2 absolute top-1/2 w-full z-0' />
                </div>

                <div className='my-10 flex justify-between flex-wrap gap-5'>

                    <div className="text-center shadow-[0.1rem_0.1rem_1rem_rgba(0,0,0,0.3)] hover:shadow-[0.1rem_0.1rem_1rem_rgba(0,0,0,0.5)] transition-shadow duration-300 relative pt-4 sm:flex-1">
                        <IoBookSharp className='inline text-5xl text-indigo-800' />
                        <h4 className="text-xl font-bold py-4 text-indigo-700 hover:underline">Lecciones Básicas</h4>
                        <p className="my-4 px-2">
                            Aprende el abecedario, números, saludos y expresiones cotidianas paso a paso con guías claras.
                        </p>
                        <hr className="border-1 border-indigo-900 absolute w-full" />
                    </div>

                    <div className="text-center shadow-[0.1rem_0.1rem_1rem_rgba(0,0,0,0.3)] hover:shadow-[0.1rem_0.1rem_1rem_rgba(0,0,0,0.5)] transition-shadow duration-300 relative pt-4 bg-indigo-50 sm:flex-1">
                        <MdVideocam className='inline text-5xl text-indigo-800' />
                        <h4 className="text-xl font-bold py-4 text-indigo-700 hover:underline">Práctica con Cámara</h4>
                        <p className="my-4 px-2">
                            Activa tu cámara y practica cada seña con reconocimiento inteligente de movimientos en vivo.
                        </p>
                        <hr className="border-1 border-indigo-900 absolute w-full" />
                    </div>

                    <div className="text-center shadow-[0.1rem_0.1rem_1rem_rgba(0,0,0,0.3)] hover:shadow-[0.1rem_0.1rem_1rem_rgba(0,0,0,0.5)] transition-shadow duration-300 relative pt-4 bg-indigo-50 sm:flex-1">
                        <FaUsers className='inline text-5xl text-indigo-800' />
                        <h4 className="text-xl font-bold py-4 text-indigo-700 hover:underline">Progreso Personal</h4>
                        <p className="my-4 px-2">
                            Lleva el control de tus lecciones completadas y repasa las señas aprendidas cuando quieras.
                        </p>
                        <hr className="border-1 border-indigo-900 absolute w-full" />
                    </div>

                    <div className="text-center shadow-[0.1rem_0.1rem_1rem_rgba(0,0,0,0.3)] hover:shadow-[0.1rem_0.1rem_1rem_rgba(0,0,0,0.5)] transition-shadow duration-300 relative pt-4 sm:flex-1">
                        <FaCommentSms className='inline text-5xl text-indigo-800' />
                        <h4 className="text-xl font-bold py-4 text-indigo-700 hover:underline">Chat en Vivo</h4>
                        <p className="my-4 px-2">
                            Comunícate en tiempo real con otros estudiantes para resolver dudas y practicar juntos.
                        </p>
                        <hr className="border-1 border-indigo-900 absolute w-full" />
                    </div>

                </div>
            </section>


            <footer id="contact" className='text-center bg-indigo-50 p-6 sm:px-20 sm:py-10 mt-20 rounded-tr-3xl rounded-tl-3xl space-y-8'>

                <div className='flex justify-between items-center'>
                    <div className='text-3xl font-extrabold text-indigo-800'>Contáctanos</div>
                    <ul className='flex gap-4 text-indigo-900'>
                        <li><FaFacebook className='text-2xl' /></li>
                        <li><FaSquareInstagram className='text-2xl' /></li>
                        <li><FaXTwitter className='text-2xl' /></li>
                    </ul>
                </div>

                <div className='flex justify-between items-center'>
                    <div className='text-left'>
                        <p className='font-bold my-2'>Email: contacto@senas.ec</p>
                        <p className='font-bold'>Teléfono: 0995644186</p>
                    </div>
                    <div className='flex-1 sm:max-w-1/2'>
                        <form action="#" className='w-full p-4'>
                            <fieldset className='border-2 border-indigo-900 p-4 rounded-sm'>
                                <legend className='bg-indigo-950 w-full text-left text-white pl-2 py-2'>Suscríbete a novedades</legend>
                                <div className='flex justify-between gap-4'>
                                    <input type="email" placeholder="Ingresa tu correo" className='sm:flex-1 border border-gray-300 rounded-md focus:outline-none px-2' />
                                    <button className='flex-1 sm:max-w-40 border bg-indigo-950 p-1 rounded-lg text-white'>Enviar</button>
                                </div>
                            </fieldset>
                        </form>
                    </div>
                </div>

                <hr className='border-1 border-indigo-800' />

                <p className='font-semibold'>
                    copyright - © - SEÑAS 2026
                </p>
            </footer>

        </>
    )
}