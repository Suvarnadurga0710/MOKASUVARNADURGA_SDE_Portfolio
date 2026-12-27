# MSD — Moka Suvarna Durga Portfolio

A single-page Angular portfolio website using a white, light-cyan and deep-cyan professional palette.

## Requirements
- Node.js (LTS recommended)
- npm

## Run locally
1. Extract the ZIP.
2. Open the extracted `msd-portfolio-angular` folder in VS Code.
3. Open a terminal in that folder.
4. Run:

   ```bash
   npm install
   npm start
   ```

5. Open **http://localhost:3000**. The start script is configured to use port 3000.

## Build
```bash
npm run build
```

## Resume
The supplied Resume is included at `public/assets/Suvarna_Resume.pdf`. The portfolio has both **View Resume** and **Download Resume** links.

## Update profile links
Edit `src/app/app.component.html` to update the LeetCode, GitHub and LinkedIn links.

## Notes
- CodeChef and GeeksforGeeks are intentionally not included.
- The phone number and education details are taken from the supplied Resume.
- This project is an Angular 19 standalone application. `node_modules` is intentionally not included; install dependencies with `npm install`.
