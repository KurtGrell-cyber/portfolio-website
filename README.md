<div align="center">

# KG.dev — Developer Portfolio

An extremely modern personal portfolio: an **animated Three.js 3D background** (particle field + rotating wireframe), **glassmorphism** cards, a **typing** role animation, and mouse-parallax — with a graceful Canvas fallback if WebGL/CDN is unavailable. Pure HTML, CSS & JavaScript.

<p>
  <img src="https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white" alt="HTML5" />
  <img src="https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white" alt="CSS3" />
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript" />
  <img src="https://img.shields.io/badge/Three.js-000000?style=for-the-badge&logo=three.js&logoColor=white" alt="Three.js" />
</p>

<a href="https://kurtgrell-cyber.github.io/portfolio-website/"><img src="https://img.shields.io/badge/%F0%9F%94%97_Live_Demo-Open_it_live-22C55E?style=for-the-badge" alt="Live Demo" /></a>


<img src="docs/screenshot.png" width="100%" alt="Portfolio website" />

</div>

---

## ✨ Features

- 🌌 **Three.js background** — 900-particle field + a glowing wireframe icosahedron
- 🪟 **Glassmorphism** — frosted cards with blur, borders & depth
- ⌨️ **Typing animation** — cycling role titles, pure JS
- 🖱️ **Mouse parallax** — the camera drifts with the cursor
- 🛟 **Graceful fallback** — a Canvas particle network if WebGL isn't available
- 📱 **Responsive** — adapts cleanly to mobile
- 🎯 **Real projects** — links straight to my open-source work

## 🧰 Tech Stack

<img src="https://skillicons.dev/icons?i=html,css,js,threejs&theme=dark" alt="Stack" />

## ▶️ Run it locally

```bash
git clone https://github.com/KurtGrell-cyber/portfolio-website.git
cd portfolio-website
python -m http.server 8080   # → http://localhost:8080
```

Or open `index.html` directly (needs internet for the Three.js CDN; the Canvas fallback works offline).

## 📂 Structure

```
portfolio-website/
├── index.html      # sections & content
├── style.css       # glassmorphism theme
├── script.js       # Three.js scene + typing + fallback
└── docs/screenshot.png
```

## 📄 License

Distributed under the MIT License. See [`LICENSE`](LICENSE).

---

<div align="center">
  <sub>Built with ❤️ by <a href="https://github.com/KurtGrell-cyber">Kurt Grell</a></sub>
</div>
