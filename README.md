# Instagram-like REST Demo (Express + EJS)

Minimal Instagram-like demo built with Express, EJS templates and simple in-memory data.  
Easy to run locally, intended for learning routing, CRUD with forms, method-override, and basic frontend styling.

## Features
- List posts (index)
- Create new posts (new)
- View a single post (show)
- Edit post caption (edit)
- Delete posts
- Styled UI with a modern look (public/style.css)
- No DB required — uses in-memory array (good for quick demos)

## Tech stack
- Node.js (v14+ recommended)
- Express
- EJS template engine
- method-override for PUT/PATCH/DELETE via forms
- uuid for simple unique ids
- Vanilla CSS (public/style.css)

## Quick start (Windows)
1. Clone or copy this repo to your machine.
2. Open PowerShell or Command Prompt in project folder:
   ```powershell
   cd "c:\Users\Venkata Bhuvan\OneDrive\Desktop\web d\backend\REST"
   ```
3. Install dependencies:
   ```powershell
   npm install
   ```
4. Start the server:
   ```powershell
   node index.js
   ```
   or add a start script to package.json and run:
   ```powershell
   npm start
   ```
5. Open http://localhost:8080/posts

## Routes
- GET /posts — list all posts (index.ejs)
- GET /posts/new — form to create a post (new.ejs)
- POST /posts — receive new post form, redirect to /posts
- GET /posts/:id — show a post (show.ejs)
- GET /posts/:id/edit — edit form (edit.ejs)
- PATCH /posts/:id — update caption (method-override)
- DELETE /posts/:id — delete post

Notes:
- Static assets are served from the `public` folder (`app.use(express.static(...))`).
- method-override is used by adding `?_method=PATCH` or `?_method=DELETE` to form actions.

## File structure (important files)
- index.js — Express app and routes
- views/
  - index.ejs
  - new.ejs
  - show.ejs
  - edit.ejs
- public/
  - style.css — global/custom styles used by EJS templates
- README.md — this file

## Styling tips
- Edit `public/style.css` to tweak the look. The current CSS includes:
  - rounded cards for posts
  - hover image scale
  - gradient buttons/links for actions
  - dedicated classes for index, show, form pages

## Example: Create a post (curl)
```bash
curl -X POST http://localhost:8080/posts \
  -d "insta_ID=Demo&image=https://example.com/img.jpg&caption=Hello"
```

## Troubleshooting
- CSS not updating? Clear cache or force reload (Ctrl+F5). Confirm `app.use(express.static(...))` exists and `public/style.css` path matches link in EJS (`/style.css` or `/styles.css` whichever you use).
- "New post" page shows a post instead: ensure `/posts/new` route is defined before `/posts/:id`.
- Data resets on restart — this app uses an in-memory array. Persist with a DB (e.g., SQLite, MongoDB) if needed.

## Extend ideas
- Add image upload instead of URL
- Persist posts to a database
- Add likes/comments and user auth
- Add responsive grid layout for index page

