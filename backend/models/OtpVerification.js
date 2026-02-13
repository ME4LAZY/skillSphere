import mongoose from 'mongoose'

const otpSchema = new mongoose.Schema(
  {
    email: { type: String, required: true, lowercase: true },
    phone: { type: String },
    otp: { type: String, required: true },
    expiresAt: { type: Date, required: true },
    pendingUserData: {
      name: String,
      phone: String,
      password: String,
      photoUrl: String,
      bio: String,
      skills: [String],
    },
  },
  { timestamps: true }
)

otpSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 })

export default mongoose.model('OtpVerification', otpSchema)
