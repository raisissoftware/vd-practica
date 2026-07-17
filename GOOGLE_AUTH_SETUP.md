# Google OAuth-Only Authentication Setup Guide

## ✅ What's Been Changed

Your application is now configured to use **Google OAuth only** for authentication. Local email/password login has been removed.

### Benefits:
- ✅ No password storage (more secure)
- ✅ Single sign-on (faster, fewer passwords for users)
- ✅ Users manage passwords through Google
- ✅ Automatic account creation on first login
- ✅ Trusted authentication provider

---

## 🚀 Setup Steps (Complete)

### Step 1: Get Google OAuth Credentials

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project (or use existing one)
3. Enable "Google+ API"
4. Go to **Credentials** → **Create Credentials** → **OAuth 2.0 Client ID**
5. Select **Web Application**
6. Add Authorized JavaScript origins:
   ```
   http://localhost:4321
   http://127.0.0.1:4321
   ```
7. Add Authorized redirect URIs:
   ```
   http://localhost:4321/api/auth/callback/google
   ```
8. Copy your:
   - **Client ID** (starts with `...apps.googleusercontent.com`)
   - **Client Secret**

### Step 2: Configure Environment Variables

Create `.env.local` file in your project root (or update existing):

```env
# Google OAuth
PUBLIC_GOOGLE_CLIENT_ID="YOUR_GOOGLE_CLIENT_ID_HERE"
GOOGLE_CLIENT_ID="YOUR_GOOGLE_CLIENT_ID_HERE"
GOOGLE_CLIENT_SECRET="YOUR_GOOGLE_CLIENT_SECRET_HERE"

# Database
DATABASE_URL="file:./dev.db"
```

**⚠️ Important:**
- `PUBLIC_GOOGLE_CLIENT_ID` - Public, safe to expose in frontend
- `GOOGLE_CLIENT_SECRET` - Keep secret, server-side only
- Restart your dev server after creating/updating `.env.local`

### Step 3: Initialize Database

```bash
# Install dependencies
pnpm install

# Generate Prisma Client
pnpm exec prisma generate

# Create database and schema
pnpm exec prisma db push

# Seed initial data (creates USER and ADMIN roles)
pnpm exec prisma db seed
```

### Step 4: Start Development Server

```bash
pnpm dev
```

Open `http://localhost:4321` in your browser.

---

## 🔐 How It Works

### User Flow:

1. **First Visit**: User clicks "Sign in with Google"
2. **Google Login**: Redirected to Google login page
3. **Authorization**: User approves access to email/profile
4. **Auto-Registration**: Account automatically created in database
5. **Session Created**: User is logged in
6. **Redirect**: Sent to `/services` page

### Subsequent Logins:
- User clicks "Sign in with Google"
- Already have account? Instant login
- 7-day session expiry

---

## 📁 Key Files

| File | Purpose |
|------|---------|
| `src/pages/api/auth/login/google.ts` | Initiates Google OAuth flow |
| `src/pages/api/auth/callback/google.ts` | Handles Google callback, creates/logs in users |
| `src/pages/api/auth/logout.ts` | Logout endpoint |
| `src/components/sections/misc/Authentication.astro` | Google login button in navbar |
| `prisma/schema.prisma` | Database schema |

---

## 🎯 Features

### ✅ Implemented:
- Google OAuth login
- Automatic user registration
- Session management (7-day expiry)
- Logout functionality
- Connection status in navbar (shows email)
- Secure httpOnly cookies
- CSRF protection

### 📋 User Flow:
1. Click "Sign in with Google" in navbar
2. Login with Google account
3. See your email in navbar
4. Click ❌ to logout

---

## 📊 Database Schema

### User Model:
```
id (UUID) - Primary key
email - Google email (unique)
passwordHash - NULL (not used with Google)
googleId - Google user ID (unique)
roleId - User role (USER or ADMIN)
sessions - Active sessions
twoFactorEnabled - MFA flag
```

### Session Model:
```
id (UUID) - Session token (stored as cookie)
userId - Reference to user
createdAt - Creation timestamp
expiresAt - Expiry date (7 days)
```

### Role Model:
```
id (UUID)
name - "USER" or "ADMIN" (seeded automatically)
```

---

## 🔒 Security Features

- ✅ OAuth 2.0 (industry standard)
- ✅ CSRF token validation
- ✅ Secure httpOnly cookies
- ✅ Session expiry (7 days)
- ✅ SameSite=lax cookie policy
- ✅ No passwords stored locally
- ✅ Automatic account creation prevents duplicate registration

---

## 🧪 Testing

1. **Test Login:**
   - Click "Sign in with Google" in navbar
   - Enter your Google credentials
   - Should be redirected to `/services`
   - Your email appears in navbar

2. **Test Logout:**
   - Click ❌ next to your email
   - Navbar should show "Sign in with Google" again

3. **Test Session Persistence:**
   - Login once
   - Refresh the page
   - Your email should still appear (session preserved)

4. **Test Auto-Registration:**
   - Use a different Google account
   - First time clicking will auto-create account
   - Account appears in database with USER role

---

## 🛠️ Troubleshooting

### "Google login button not showing"
- **Solution**: Check that `PUBLIC_GOOGLE_CLIENT_ID` is in `.env.local`
- Restart dev server: `pnpm dev`

### "OAuth Error: redirect_uri_mismatch"
- **Solution**: Add correct redirect URI in Google Console:
  ```
  http://localhost:4321/api/auth/callback/google
  ```

### "User not logged in after Google callback"
- **Solution**: Check browser console (F12) for errors
- Ensure roles exist: `pnpm exec prisma db seed`
- Check database has USER role: `pnpm exec prisma studio`

### "Email not showing in navbar"
- **Solution**: 
  - Force refresh (Ctrl+F5)
  - Check browser cookies (F12 → Application → Cookies)
  - Verify session was created in database

---

## 📝 Environment Variables Summary

```env
# Required for production/testing:
PUBLIC_GOOGLE_CLIENT_ID=xxxxx.apps.googleusercontent.com
GOOGLE_CLIENT_ID=xxxxx.apps.googleusercontent.com
GOOGLE_CLIENT_SECRET=GOCSPX-xxxxxxxxxxxxxx

# Database (SQLite, auto-created):
DATABASE_URL=file:./dev.db
```

---

## 🎓 Next Steps (Optional)

1. **Add more OAuth providers** (GitHub, Microsoft)
2. **Implement role-based access control** (ADMIN dashboard)
3. **Add user profile page**
4. **Set up production deployment** (change localhost URLs)
5. **Enable two-factor authentication (2FA)**
6. **Add email notifications**

---

## ❓ FAQ

**Q: Can I go back to local login?**
A: Yes, but Google OAuth is more secure. See `src/pages/api/auth/register.ts` and `src/pages/api/auth/login/local.ts` if needed.

**Q: What if user deletes their Google account?**
A: They can't login anymore, but their database account remains. Could implement email-based recovery.

**Q: How do I implement ADMIN accounts?**
A: Use `pnpm exec prisma studio` to manually change user's roleId to the ADMIN role ID.

**Q: Is it HTTPS required?**
A: No for development. For production, you must use HTTPS and update environment variables with production URLs.

**Q: Session expiry too short?**
A: Edit `src/pages/api/auth/callback/google.ts` line 68: change `7` to desired days.

---

## 📞 Support

If you encounter issues:
1. Check browser console (F12 → Console)
2. Check terminal output for server errors
3. Verify `.env.local` file exists and has correct values
4. Restart dev server after any changes

Enjoy seamless Google authentication! 🎉
