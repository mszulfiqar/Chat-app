import prisma from "../../utils/primsa.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { emailTemplate } from "../../utils/emailTeplate.js";
import { resendingMail } from "../../utils/resend.js";

export const createUser = async (req, res) => {
    try {
        const { name, email, password } = req.body;

        if (!name || !email || !password) {
            return res.status(400).json({ message: "Form Incomplete" })
        }

        const existingUser = await prisma.user.findFirst({ where: { email } })
        if (existingUser) {
            return res.status(400).json({ message: "User already exists!  " })
        }

        const hashedPassword = await bcrypt.hash(password, 10)

        const user = await prisma.user.create({
            data: {
                name:name,
                email: email,
                password: hashedPassword,
            }
        })

        const token = jwt.sign(
            { userID: user.id },
            process.env.EMAIL_VERIFICATION_SECRET,
            { expiresIn: '1hr' }
        );

        const expiresAt = new Date();
        expiresAt.setUTCHours(expiresAt.getUTCHours()  + 1);

        await prisma.verifiactionTokens.create({
            data: {
                token,
                userID: user.id,
                expeiresAt: expiresAt
            }
        })

        const verifyLink = `${process.env.FRONTEND_URL}/verify-email?token=${token}`
        const html = emailTemplate(verifyLink)
        await resendingMail(user.email,"Verify your Account", html )

        res.status(201).json({ message: "Signup successful. Please verify your email." });
    } catch (error) {
        console.log(error)
        res.status(500).json({ error: "Something went wrong" });
    }
}