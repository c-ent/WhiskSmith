# whiskmith (React + Three.js)

    npm install
    npm run dev

- `src/App.jsx` – React UI (intro, quiz, result) and state
- `src/three/createScene.js` – the 3D scene (cup, ingredients, mound, animations); React drives it through `start / launch / apply / finish / back / reset / dispose`
- `src/data.js` – questions and personas

Three.js is pinned to 0.128.0 so lighting and colors match the original. Newer versions change light units and color management, so colors would need retuning to upgrade.
