import nodemailer from "nodemailer";

export async function sendVerificationCode(email: string, code: string) {
  const user = process.env.GMAIL_USER;
  const pass = process.env.GMAIL_APP_PASSWORD;
  if (!user || !pass) throw new Error("Gmail SMTP não configurado.");
  const transporter = nodemailer.createTransport({ service: "gmail", auth: { user, pass } });
  await transporter.sendMail({
    from: `ICANT <${user}>`,
    to: email,
    subject: "Seu código de verificação ICANT",
    text: `Seu código de verificação é ${code}. Ele expira em 10 minutos.`,
    html: `<div style="background:#050505;color:#fff;padding:32px;font-family:Arial,sans-serif"><h1 style="margin:0 0 16px">ICANT</h1><p>Use o código abaixo para confirmar seu cadastro:</p><div style="font-size:38px;font-weight:900;letter-spacing:8px;margin:24px 0">${code}</div><p style="color:#aaa">O código expira em 10 minutos. Não compartilhe com ninguém.</p></div>`
  });
}
