# Abdul Hossain — Portfolio

A single-page portfolio site built from scratch with plain HTML, CSS, and JavaScript —
no build tools, no frameworks, no dependencies to install. It's designed to be hosted for
free on **GitHub Pages**.

Live structure: Hero → About → Experience (Mission Log) → Leadership → Projects
(Deployments) → Skills (Systems) → Education → Contact.

---

## 1. Put it on GitHub

1. Create a new repository on GitHub. If you want it at `https://<username>.github.io`
   directly, name the repo exactly `<username>.github.io`. Otherwise any name works and
   it'll be served at `https://<username>.github.io/<repo-name>`.
2. Upload these files to the repo (via the GitHub web UI "Add file → Upload files", or
   with git — see below).

### Using git from your terminal
```bash
cd portfolio
git init
git add .
git commit -m "Initial portfolio site"
git branch -M main
git remote add origin https://github.com/<username>/<repo-name>.git
git push -u origin main
```

## 2. Turn on GitHub Pages

1. In your repo, go to **Settings → Pages**.
2. Under "Build and deployment", set **Source** to "Deploy from a branch".
3. Set **Branch** to `main` and folder to `/ (root)`. Save.
4. GitHub will give you a URL (usually live within a minute or two):
   `https://<username>.github.io/<repo-name>/`

Any time you push new commits to `main`, the live site updates automatically within a
minute or so — no rebuild step needed.

---

## 2. File overview

```
portfolio/
├── index.html   ← all page content lives here (text, sections, links)
├── style.css    ← all visual styling (colors, fonts, spacing, layout)
├── script.js    ← small bits of interactivity (hero animation, footer year)
└── README.md    ← this file
```

You only need to touch `index.html` for content changes. Only touch `style.css` if you
want to change how something looks.

---

## 3. How to add / edit things

### Update your contact info
Search `index.html` for your email/phone/links — they appear in two places, the hero
section near the top and the footer near the bottom:
```html
<a href="mailto:abdulhossain925@gmail.com">abdulhossain925@gmail.com</a>
<a href="tel:9292806343">929-280-6343</a>
```
Replace the email/number and the visible text together, and do the same in the footer block.

### Add a new job to "Experience"
Find the `<ol class="log">` inside `<section id="log" ...>`. Each job is one
`<li class="log-entry">` block. Copy an existing one and edit it:

```html
<li class="log-entry">
  <div class="log-meta mono">
    <span class="log-time">MONTH YEAR — MONTH YEAR</span>
    <span class="log-status status-active">ACTIVE</span> <!-- or status-complete / COMPLETE -->
  </div>
  <div class="log-body">
    <h3>Job Title</h3>
    <p class="log-org">Company <span class="sep">·</span> Team/Program <span class="sep">·</span> City, State</p>
    <ul>
      <li>What you did, first bullet.</li>
      <li>What you did, second bullet.</li>
    </ul>
  </div>
</li>
```
Paste new entries at the **top** of the list to keep the most recent role first.
Use `status-active` + `ACTIVE` for a current role, or `status-complete` + `COMPLETE` for a past one.

### Add a new project ("Deployments")
Find `<div class="deploy-grid">` inside `<section id="deployments" ...>`. Each project is
one `<article class="deploy-card">`:

```html
<article class="deploy-card">
  <h3>Project Name</h3>
  <p class="deploy-stack mono">Tech · Stack · Here</p>
  <ul>
    <li>What the project does / your role in it.</li>
    <li>Another detail.</li>
  </ul>
</article>
```
The grid automatically adjusts to 1 column on mobile and wraps to new rows if you add a
3rd, 4th, etc. project.

### Add or change a skill
Find `<section id="systems" ...>`. Each category is a `.system-group`; each skill is a
`<span>` inside `.tags`:
```html
<div class="system-group">
  <h3 class="mono">CATEGORY NAME</h3>
  <div class="tags">
    <span>Skill One</span><span>Skill Two</span>
  </div>
</div>
```
Add a `<span>New Skill</span>` to an existing group, or copy the whole `.system-group`
block to add a new category.

### Update education
Find `<section id="education" ...>` — it's a single block, edit the degree, school, city,
and dates directly.

### Change colors / fonts
Open `style.css` and look at the top `:root { ... }` block — every color and font in the
site is defined once there:
```css
--bg:      #0A0E14;   /* page background */
--amber:   #FF9F1C;   /* accent color (buttons, highlights) */
--teal:    #5EEAD4;   /* secondary accent (status, links) */
```
Change a value there and it updates everywhere that color is used.

### Turn off the hero background animation
If you'd rather have a plain, static hero, delete this line from `index.html`:
```html
<canvas id="signal-canvas" aria-hidden="true"></canvas>
```
(It's already automatically disabled for visitors with reduced-motion settings turned on.)

---

## 4. Preview changes locally before pushing

You don't need any tools installed — just open `index.html` directly in your browser
(double-click it, or drag it into a browser window) to preview changes.

If you want a local server (closer to how GitHub Pages serves it), and you have Python
installed:
```bash
cd portfolio
python3 -m http.server 8000
```
then visit `http://localhost:8000` in your browser.

---

## 5. Custom domain (optional)

If you buy a domain (e.g. `abdulhossain.dev`) later:
1. Add a file named `CNAME` to the repo root containing just your domain, e.g.:
   ```
   abdulhossain.dev
   ```
2. At your domain registrar, point the domain's DNS to GitHub Pages (GitHub's docs:
   Settings → Pages → "Custom domain" will show exact records to add).
