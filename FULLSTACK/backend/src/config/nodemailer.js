import nodemailer from 'nodemailer';
import dotenv from 'dotenv';
dotenv.config();

const sendMail = async (to, subject, html) => {
    const { HOST_MAILTRAP, PORT_MAILTRAP, USER_MAILTRAP, PASS_MAILTRAP } = process.env;
    const port = Number(PORT_MAILTRAP);

    if (!HOST_MAILTRAP || !Number.isInteger(port) || !USER_MAILTRAP || !PASS_MAILTRAP) {
        throw new Error("Configura las credenciales SMTP en el archivo .env");
    }

    const transporter = nodemailer.createTransport({
        host: HOST_MAILTRAP,
        port,
        secure: port === 465,
        auth: {
            user: USER_MAILTRAP,
            pass: PASS_MAILTRAP,
        },
    });

    const info = await transporter.sendMail({
        from: `"SEÑAS" <${USER_MAILTRAP}>`,
        to,
        subject,
        html,
    });
    console.log("✅ Email enviado:", info.messageId);
};

export default sendMail;