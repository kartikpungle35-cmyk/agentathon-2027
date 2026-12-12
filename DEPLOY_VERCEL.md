# How to Deploy AGENTATHON on Vercel (Step-by-Step Guide)

This guide explains **every single step** cleanly — even if you have never deployed a full-stack website before.

Your website will run completely online at a `https://...vercel.app` link and save **all registrations, Round 1 submissions, admin settings, announcements, and contact messages** permanently in **MongoDB Atlas (Free Cloud Database)**.

---

## Step 1: Create Your Free Cloud Database (MongoDB Atlas)

Vercel does not save files permanently on disk, so we use **MongoDB Atlas** (free tier).

1. Go to [mongodb.com/atlas](https://www.mongodb.com/atlas) and click **Try Free** (sign in with Google or email).
2. Choose the **M0 (FREE)** cluster tier, leave the default provider/region (or pick one near India/Asia), and click **Create Deployment**.
3. **Create a Database User** (it may pop up right away):
   - Choose **Username and Password**.
   - Enter a username (for example: `agentathonadmin`).
   - Enter a strong password using **letters and numbers only** (avoid `@`, `:`, `/`, `#`, `?` so the connection URL stays valid).
   - **Save this username and password somewhere safe.**
   - Click **Create Database User**.
4. **Allow Network Access (Very Important!)**:
   - In the left menu under **Security**, click **Network Access**.
   - Click **+ ADD IP ADDRESS**.
   - Click **ALLOW ACCESS FROM ANYWHERE** (it fills in `0.0.0.0/0`).
   - Click **Confirm**. *(Without this, Vercel will be blocked from reaching your database.)*
5. **Get Your Connection String (`MONGODB_URI`)**:
   - In the left menu under **Deployment**, click **Database** → **Connect** → **Drivers** (Node.js).
   - Copy the string shown (it looks like):
     `mongodb+srv://agentathonadmin:<db_password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority`
   - Replace `<db_password>` with your database password from Step 1.3, and add `agentathon` right before the `?`:
     ```text
     mongodb+srv://agentathonadmin:YOUR_PASSWORD@cluster0.xxxxx.mongodb.net/agentathon?retryWrites=true&w=majority
     ```

---

## Step 2: Upload Your Project to GitHub Safely

Your `.gitignore` file already blocks `server/.env` and `node_modules/` so your private passwords are never uploaded.

1. Create a new empty repository on [github.com/new](https://github.com/new) (for example: `agentathon-2027`). Do **not** add a README or `.gitignore` on GitHub.
2. Open PowerShell inside your project folder (`c:\Users\Kartik\OneDrive\Documents\Desktop\web`) and run:
   ```powershell
   git init
   git add .
   git commit -m "AGENTATHON 2027 MERN stack ready for Vercel"
   git branch -M main
   git remote add origin https://github.com/YOUR_GITHUB_USERNAME/agentathon-2027.git
   git push -u origin main
   ```

---

## Step 3: Deploy on Vercel & Set Your Own Email / Password

1. Go to [vercel.com](https://vercel.com) and sign in with **Continue with GitHub**.
2. Click **Add New → Project** and click **Import** next to `agentathon-2027`.
3. **Do NOT change Framework Preset or Build Commands** — `vercel.json` configures everything automatically!
4. Before clicking Deploy, expand **Environment Variables** and add these **4 required variables** (one by one, clicking **Add** after each):

| Name | Value (You Choose!) |
| :--- | :--- |
| `MONGODB_URI` | Your MongoDB Atlas connection string from Step 1.5 |
| `JWT_SECRET` | Any random 32+ character text (example: `agthn_2027_super_long_random_key_948271`) |
| `ADMIN_EMAIL` | **Your own email** that you will use to log into `/admin` (example: `you@example.com`) |
| `ADMIN_PASSWORD` | **Your own strong password** that you will use to log into `/admin` |

5. Click **Deploy** and wait ~1–2 minutes until Vercel shows **Congratulations!**

---

## Step 4: Check That Database & Admin Login Work

1. Open your live link: `https://YOUR-PROJECT.vercel.app/api/health`
   - You should see:
     ```json
     { "ok": true, "service": "agentathon-api", "dbMode": "mongodb" }
     ```
   - If `dbMode` is `"mongodb"`, your database is connected and saving properly!
2. Open `https://YOUR-PROJECT.vercel.app/login` and sign in with the exact `ADMIN_EMAIL` and `ADMIN_PASSWORD` you entered in Vercel.
3. You will land on **`/admin`**, where you can:
   - Edit all `[Awaiting Confirmation]` placeholders (**Event Config** tab)
   - Publish announcements (**Announcements** tab)
   - View registered teams and export CSV (**Teams** tab)
   - Evaluate Round 1 proposals (**Round 1 Evaluation** tab)
   - Toggle **Publish Round 1 Shortlist** / **Publish Final Results** (**Overview & Toggles** tab)
4. To view raw database records anytime, open **MongoDB Atlas → Database → Browse Collections → `agentathon`**.

---

## Important Things to Remember

1. **How to change your Admin Email or Password later:**
   - Go to **Vercel Dashboard → Your Project → Settings → Environment Variables**.
   - Edit `ADMIN_PASSWORD` (or `ADMIN_EMAIL`), click **Save**, then go to **Deployments → `...` → Redeploy** so the change takes effect.
   - *(Note: Vercel does not read updated environment variables until you click **Redeploy**.)*
2. **Whenever you make code changes later:**
   - Run `npm run build` locally (optional if only editing React; Vercel also rebuilds automatically), then push to GitHub:
     ```powershell
     git add .
     git commit -m "Describe your change"
     git push
     ```
   - Vercel automatically rebuilds and updates your live website in ~1 minute.
3. **Never share or commit your `MONGODB_URI`, `JWT_SECRET`, or `ADMIN_PASSWORD`** inside public code files — keep them strictly in Vercel **Environment Variables** (for production) and `server/.env` (for local testing).
