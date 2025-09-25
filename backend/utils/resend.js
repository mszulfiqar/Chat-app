import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API);

export const resendingMail = async (userName, subject, html) => {
    try {
        await resend.emails.send({
            from: 'onboarding@resend.dev',
            to: userName,
            subject: subject,
            html
        });
    } catch (error) {
        console.log(error)
    }
}
