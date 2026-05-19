# ✨ Simply Mama Lita's Content Hub

AI-powered content creation tool for the Simply Mama Lita's brand — write Instagram posts, Facebook posts, blog articles, devotionals, product descriptions, and Reel captions in the Mama Lita's brand voice.

---

## 🚀 Deploy to Vercel (Free — 5 Minutes)

### Step 1 — Create a GitHub repository
1. Go to **github.com** and log in
2. Click **+** → **New repository**
3. Name it `mamalitas-content-hub`
4. Set to **Public** → Click **Create repository**
5. Click **"uploading an existing file"**
6. Open the unzipped `mamalitas-content-hub` folder on your computer
7. Press **Cmd+A** (Mac) or **Ctrl+A** (Windows) to select all files inside
8. Drag them into the GitHub upload box
9. Click **Commit changes**

### Step 2 — Deploy on Vercel
1. Go to **vercel.com** → log in with GitHub
2. Click **Add New Project**
3. Select `mamalitas-content-hub`
4. Leave all settings as default
5. Click **Deploy**
6. Live in ~2 minutes at a URL like `mamalitas-content-hub.vercel.app`

---

## 📁 What Each File Does

```
mamalitas-content-hub/
├── public/
│   └── index.html     ← Browser shell
├── src/
│   ├── index.js       ← App entry point (don't edit)
│   └── App.jsx        ← THE CONTENT HUB — all logic lives here
├── package.json       ← Dependencies
├── vercel.json        ← Vercel build config
└── README.md          ← This guide
```

---

## 🛠 Customizing the Tool

All customization happens inside `src/App.jsx`:

### Add new topic suggestions
Find the `TOPICS` object and add items to any content type array:
```js
instagram: ["Your new topic here", ...existing topics],
```

### Update the brand voice
Find the `BRAND_SYSTEM` constant at the top and edit the brand description, tone rules, or audience details.

### Add new content types
Add a new entry to `CONTENT_TYPES` array with an id, label, icon, and color.

---

## 📱 Embed on Your Website
Once deployed, paste this into Squarespace, Wix, WordPress, or Carrd:

```html
<iframe src="YOUR-VERCEL-URL-HERE" width="100%" height="850px" frameborder="0"></iframe>
```

---

## 🔗 Link Both Tools Together
You now have two Simply Mama Lita's tools:
- **Finance Dashboard** → `mamalitas-finance.vercel.app`
- **Content Hub** → `mamalitas-content-hub.vercel.app`

Consider creating a Linktree or landing page that links to both!

---

Built with love for every mama building something beautiful. 🤍
*Simply Mama Lita's — Faith · Family · Finance*
