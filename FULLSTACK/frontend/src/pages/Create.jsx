import { Form } from '../components/create/Form'
import storeProfile from '../context/storeProfile'

const Create = () => {
    const { user } = storeProfile()

    return (
        <div>
            <h1 className='font-black text-4xl text-gray-500'>Registrar usuario</h1>
            <hr className='my-4 border-t-2 border-gray-300' />
            {user?.rol === 'admin'
                ? <><p className='mb-8'>Crea la cuenta de un estudiante de lengua de señas.</p><Form /></>
                : <p>Este módulo es solo para administradores.</p>}
        </div>
    )
}

export default Create