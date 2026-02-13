import nodemailer from 'nodemailer'

let transporter = null

async function getTransporter() {
  if (transporter) return transporter
  const user = process.env.EMAIL_USER
  const pass = process.env.EMAIL_PASS
  if (user && pass) {
    transporter = nodemailer.createTransport({
      host: process.env.EMAIL_HOST || 'smtp.ethereal.email',
      port: parseInt(process.env.EMAIL_PORT || '587', 10),
      secure: false,
      auth: { user, pass },
    })
  } else {
    transporter = nodemailer.createTransport({
      streamTransport: true,
      newline: 'unix',
      buffer: true,
    })
  }
  return transporter
}

export async function sendOTPEmail(email, otp) {
  const trans = await getTransporter()
  const mailOptions = {
    from: process.env.EMAIL_FROM || '"SkillSphere" <noreply@skillsphere.com>',
    to: email,
    subject: 'Your SkillSphere OTP',
    html: `
      <div style="font-family: sans-serif; max-width: 400px; margin: 0 auto;">
        <h2 style="color: #1f6dff;">SkillSphere</h2>
        <p>Your one-time verification code is:</p>
        <p style="font-size: 28px; font-weight: bold; letter-spacing: 4px; color: #0f172a;">${otp}</p>
        <p style="color: #64748b; font-size: 12px;">This code expires in 5 minutes. Do not share it with anyone.</p>
      </div>
    `,
  }
  try {
    const info = await trans.sendMail(mailOptions)
    if (process.env.NODE_ENV !== 'production' && !process.env.EMAIL_USER) {
      console.log('OTP (no email configured):', otp, 'Preview URL:', nodemailer.getTestMessageUrl(info))
    }
    return { success: true }
  } catch (err) {
    console.error('Email send error:', err.message)
    if (!process.env.EMAIL_USER) {
      console.log('No email config - OTP for', email, ':', otp)
      return { success: true }
    }
    throw err
  }
}
