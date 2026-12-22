import sendMail from "../config/nodemailer.js"

const sendMailToRegister = (userMail, token) => {
    if (!process.env.URL_FRONTEND) {
        throw new Error("Configura URL_FRONTEND en el archivo .env");
    }

    const confirmationUrl = new URL(`/confirm/${token}`, process.env.URL_FRONTEND);

    return sendMail(
        userMail,
        "Bienvenido a SEÑAS 🤟",
        `
    <div style="font-family: Arial, sans-serif; max-width: 520px; margin: auto; padding: 24px; border: 1px solid #e5e7eb; border-radius: 12px;">
        <h1 style="color: #4f46e5; text-align: center;">¡Bienvenido a SEÑAS! 🤟</h1>
        <p style="color: #374151; font-size: 16px;">
            Hola, gracias por unirte a nuestra comunidad de aprendizaje de lengua de señas.
            Para activar tu cuenta y comenzar tus primeras lecciones, confirma tu correo:
        </p>
    <div style="text-align: center; margin: 32px 0;">
        <a href="${confirmationUrl}"
           style="background-color: #4f46e5; color: #ffffff; padding: 12px 28px; text-decoration: none; border-radius: 8px; font-weight: bold;">
            Confirmar cuenta
        </a>
    </div>
        <p style="color: #6b7280; font-size: 13px;">
            Si no creaste esta cuenta, puedes ignorar este mensaje.
        </p>
    <hr style="border: none; border-top: 1px solid #e5e7eb;">
    <footer style="color: #6b7280; font-size: 13px; text-align: center;">
        El equipo de SEÑAS te da la más cordial bienvenida. ¡Juntos construimos un mundo más inclusivo!
    </footer>
    </div>
`
    )
}
// Enviar correo para recuperar la contraseña
const sendRecoveryMail = (userMail, token) => {

    if (!process.env.URL_FRONTEND) {
        throw new Error("Configura URL_FRONTEND en el archivo .env");
    }

    const recoveryUrl = new URL(
        `/reset-password/${token}`,
        process.env.URL_FRONTEND
    );

    return sendMail(
        userMail,
        "Recuperación de contraseña - SEÑAS 🤟",
        `
        <div style="font-family: Arial, sans-serif; max-width: 520px; margin: auto; padding: 24px; border: 1px solid #e5e7eb; border-radius: 12px;">

            <h1 style="color: #4f46e5; text-align: center;">
                Recuperación de contraseña 🤟
            </h1>

            <p style="color: #374151; font-size: 16px;">
                Hola, hemos recibido una solicitud para
                restablecer la contraseña de tu cuenta en SEÑAS.
            </p>

            <p style="color: #374151; font-size: 16px;">
                Para crear una nueva contraseña, haz clic
                en el siguiente botón:
            </p>

            <div style="text-align: center; margin: 32px 0;">
                <a href="${recoveryUrl}"
                   style="background-color: #4f46e5; color: #ffffff; padding: 12px 28px; text-decoration: none; border-radius: 8px; font-weight: bold;">
                    Restablecer contraseña
                </a>
            </div>

            <p style="color: #374151; font-size: 14px;">
                Este enlace tiene una validez de 15 minutos
                y solo podrá utilizarse una vez.
            </p>

            <p style="color: #6b7280; font-size: 13px;">
                Si no solicitaste el cambio de contraseña,
                puedes ignorar este mensaje.
            </p>

            <hr style="border: none; border-top: 1px solid #e5e7eb;">

            <footer style="color: #6b7280; font-size: 13px; text-align: center;">
                Equipo SEÑAS 🤟<br>
                ¡Juntos construimos un mundo más inclusivo!
            </footer>

        </div>
        `
    );
};

const sendMailToStudent = (userMail, password) => {
    const loginUrl = new URL("/login", process.env.URL_FRONTEND);
    return sendMail(
        userMail,
        "Tu cuenta de SEÑAS 🤟",
        `<h1>¡Bienvenido a SEÑAS! 🤟</h1>
        <p>Tu cuenta para aprender lengua de señas ya está lista.</p>
        <p><b>Correo:</b> ${userMail}<br><b>Contraseña temporal:</b> ${password}</p>
        <p><a href="${loginUrl}">Iniciar sesión</a></p>
        <p>Cambia tu contraseña desde tu perfil al ingresar.</p>`
    );
};

export {
    sendMailToRegister,sendRecoveryMail,
    sendMailToStudent
}