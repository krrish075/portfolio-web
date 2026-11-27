# Krrish — Cybersecurity Portfolio

A responsive, interactive personal portfolio built with React, Vite, Tailwind CSS and Framer Motion.

## Requirements

- Node.js 18.18+ (Node.js 20 LTS recommended)
- npm

Check your versions:

```bash
node -v
npm -v
```

## Run locally

1. Extract the ZIP.
2. Open the extracted `krrish-cybersecurity-portfolio` folder in VS Code or IntelliJ.
3. Open a terminal in that folder.
4. Install dependencies:

   ```bash
   npm install
   ```

5. Start the development server:

   ```bash
   npm run dev
   ```

6. Open the local URL printed by Vite (usually `http://localhost:5173`).

## Production build

```bash
npm run build
npm run preview
```

The production-ready website is generated in the `dist/` folder.

## Personalize before publishing

Open `src/data.js` and update:

- `profile.name` and `profile.initial`
- `profile.email`
- `profile.github`
- `profile.linkedin`
- `profile.location` (optional)
- Project descriptions and links

The email button copies the email configured in `src/data.js`. Social buttons use the URLs configured there. Replace the placeholder URLs before deploying.

## Deploy to Vercel

1. Create a GitHub repository and push this project.
2. Sign in to Vercel and choose **Add New → Project**.
3. Import the repository.
4. Vercel should detect Vite automatically.
5. Use `npm run build` as the build command and `dist` as the output directory.
6. Deploy.

## Project structure

```text
krrish-cybersecurity-portfolio/
├── public/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── SectionHeading.jsx
│   │   └── ProjectCard.jsx
│   ├── App.jsx
│   ├── data.js
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
├── postcss.config.js
├── tailwind.config.js
└── vite.config.js
```

## Notes

- This is a front-end portfolio. It does not include a backend or working contact form.
- The contact action copies your configured email address.
- Project entries describe academic and practice work. Add verified links, screenshots and outcomes as you complete them.
- Skill labels describe areas/tools you've explored; adjust them to reflect your current proficiency accurately.
"# portfolio-web" 
