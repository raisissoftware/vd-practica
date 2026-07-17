# Google OAuth Setup - Quick Start Checklist

## ✅ Quick Steps to Get Google Login Working

### 1️⃣ Get Google Credentials (5 minutes)

- [ ] Go to https://console.cloud.google.com/
- [ ] Create a new project (name: "ScrewFast" or similar)
- [ ] Search for "Google+ API" → Enable it
- [ ] Go to **Credentials** menu
- [ ] Click **"+ Create Credentials"** → **"OAuth 2.0 Client ID"**
- [ ] Choose **"Web Application"**
- [ ] Under "Authorized JavaScript origins", add:
  ```
  http://localhost:4321
  ```
- [ ] Under "Authorized redirect URIs", add:
  ```
  http://localhost:4321/api/auth/callback/google
  ```
- [ ] Click Create
- [ ] **Copy your Client ID** (something like: `123456789-abcdefg.apps.googleusercontent.com`)
- [ ] **Copy your Client Secret** (something like: `GOCSPX-abc123...`)

### 2️⃣ Add Environment Variables (2 minutes)

Create a file named `.env.local` in your project root folder:

```
PUBLIC_GOOGLE_CLIENT_ID=PASTE_YOUR_CLIENT_ID_HERE
GOOGLE_CLIENT_ID=PASTE_YOUR_CLIENT_ID_HERE
GOOGLE_CLIENT_SECRET=PASTE_YOUR_CLIENT_SECRET_HERE
DATABASE_URL="file:./dev.db"
```

**Replace the values with your actual credentials from Google Console!**

### 3️⃣ Initialize Database (1 minute)

```bash
pnpm install
pnpm exec prisma generate
pnpm exec prisma db push
pnpm exec prisma db seed
```

### 4️⃣ Start Server (30 seconds)

```bash
pnpm dev
```

Open `http://localhost:4321` in your browser.

---

## 🎯 Test It

1. Click **"Sign in with Google"** in the navbar
2. Login with your Google account
3. You'll be redirected to `/services`
4. Your email appears in the navbar
5. Click **❌** to logout

---

## 📋 What Was Changed

✅ Navbar now shows only "Sign in with Google"  
✅ Old email/password forms removed  
✅ Auto-registration on first Google login  
✅ Login page updated  
✅ Register page updated  

---

## 🆘 Common Issues & Fixes

### "The redirect_uri parameter doesn't match pre-configured allowed URIs"
**Fix:** Check your `.env.local` file is correct and Google Console has:
- JavaScript origin: `http://localhost:4321`
- Redirect URI: `http://localhost:4321/api/auth/callback/google`

### "PUBLIC_GOOGLE_CLIENT_ID is missing"
**Fix:** Make sure `.env.local` file exists in your root folder with the correct value

### "Could not find USER role"
**Fix:** Run `pnpm exec prisma db seed` to create the roles

### "Page stays blank after clicking Google login"
**Fix:** 
- Check browser console (F12) for errors
- Restart dev server (`pnpm dev`)
- Clear browser cookies

---

## 📁 Files Modified

- `src/components/sections/misc/Authentication.astro` - Navbar button
- `src/pages/api/auth/login.astro` - Login page
- `src/pages/api/auth/register.astro` - Register page

**NOT modified (already working):**
- `src/pages/api/auth/login/google.ts` - Google redirect
- `src/pages/api/auth/callback/google.ts` - Google callback
- `src/pages/api/auth/logout.ts` - Logout

---

## 🎓 How It Works

```
User clicks "Sign in with Google"
         ↓
Redirected to Google login page
         ↓
User logs in with Google
         ↓
Google redirects back with auth code
         ↓
App exchanges code for Google user info
         ↓
Check if user exists in database
    ├─ YES: Log them in (create session)
    └─ NO: Auto-create account and log in
         ↓
User redirected to /services
         ↓
Email shows in navbar ✅
```

---

## 🔒 Security

- ✅ No passwords stored locally
- ✅ OAuth 2.0 standard (industry approved)
- ✅ CSRF token validation
- ✅ Secure httpOnly cookies
- ✅ Automatic session expiry (7 days)

---

**That's it! You're ready to go! 🚀**

Need help? Check `GOOGLE_AUTH_SETUP.md` for detailed documentation.
