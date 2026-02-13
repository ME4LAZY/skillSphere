# SkillSphere - Full Stack Setup

## Architecture

- **Frontend**: React + Vite + Redux Toolkit + Tailwind CSS
- **Backend**: Node.js + Express
- **Database**: MongoDB (Mongoose)

## Flow

1. **Landing** → User visits homepage, clicks "Login / Sign up"
2. **Auth Modal** → Login (email + OTP) or Sign up (name, email, photo, bio, skills + OTP)
3. **OTP** → Sent to email, user enters 6-digit code, backend verifies
4. **App** → User lands in the main interface (Home, Skills, Profile, Create Post)
5. **Profile** → Edit name, phone, bio, skills, choose interested fields
6. **Skills** → Browse skills catalog, view HR profiles (Hrs category)
7. **Posts** → Create posts with media, HRs can like, users can edit/delete own posts
8. **Chat** → Message HRs or post authors

## Setup

### Backend

```bash
cd backend
npm install
# Create .env with MONGODB_URI, JWT_SECRET (see .env.example)
npm run dev
```

Runs on http://localhost:5000

### Frontend

```bash
# From project root (skillsphere/)
npm install
npm run dev
```

Runs on http://localhost:5173 (proxies /api to backend)

### Environment

**Backend (.env)**
- `MONGODB_URI` - MongoDB connection string
- `JWT_SECRET` - Secret for JWT tokens
- `PORT` - Server port (default 5000)
- `FRONTEND_URL` - CORS origin
- `EMAIL_*` - For OTP emails (optional; without config, OTP logs to console)

## API Endpoints

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | /api/auth/request-otp | - | Send OTP to email |
| POST | /api/auth/verify-otp | - | Verify OTP, return JWT + user |
| GET | /api/users/me | Yes | Get current user |
| PATCH | /api/users/me | Yes | Update profile |
| GET | /api/posts | Yes | List posts |
| POST | /api/posts | Yes | Create post |
| PATCH | /api/posts/:id | Yes | Update post |
| DELETE | /api/posts/:id | Yes | Delete post |
| POST | /api/posts/:id/like | Yes | Toggle like |
| GET | /api/skills | Yes | List skills |
| GET | /api/hr-profiles | Yes | List HR profiles |
| GET | /api/messages/conversation/:otherId | Yes | Get messages |
| POST | /api/messages/send | Yes | Send message |

## Database Models

- **User** - name, email, phone, photoUrl, bio, skills, interestedFields, role
- **OtpVerification** - email, otp, expiresAt, pendingUserData
- **Post** - authorId, title, bio, skills, mediaUrl, mediaType, likes, likedBy
- **Skill** - name, category, tags, description, imageUrl
- **HRProfile** - name, company, role, skills, bio
- **Message** - conversationId, from, to, text
