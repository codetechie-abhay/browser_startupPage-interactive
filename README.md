# browser_startupPage-interactive

An interactive, customizable browser startpage built for developers — featuring smart search bangs, live math evaluation, a Pomodoro focus timer, quick notes & to-do drawer, 5 color themes, editable bookmarks with JSON backup, and playful interactive companions.

Designed by **[Abhay (0xA13H4Y)](https://codetechie-abhay.github.io/Personal-Portfolio-website/)**.

---

## ✨ Features

- **Smart Command Search & Bangs (`/` to focus)**:
  - Switchable default search engines: **Google**, **DuckDuckGo**, **Perplexity**, and **GitHub**.
  - Built-in command prefixes:
    - `y:` / `yt:` — YouTube
    - `gh:` — GitHub
    - `ai:` — Perplexity AI
    - `so:` — Stack Overflow
    - `lc:` — LeetCode
    - `kg:` — Kaggle
    - `hf:` — Hugging Face
    - `gfg:` — GeeksforGeeks
    - `npm:` / `py:` — npm / PyPI
    - `r:` / `d:` — Reddit / DuckDuckGo
  - **Live Math Calculator**: Type `=2+2*5` for instant inline evaluation.
  - **Direct URL Detection**: Type a domain/URL to jump straight there.
- **Minimal HUD Bar**:
  - **Custom Avatar & Greeting**: Click the avatar circle to upload and persist your own profile photo.
  - **Pomodoro Focus Timer**: Built-in `25:00` Focus / Break timer with Play, Pause, and Reset controls.
  - **Quick Notes & To-Do Drawer (`Alt+N`)**: Auto-saved scratchpad and interactive focus task list.
  - **Live Clock & Typewriter Intro**: Toggleable 24-hour/12-hour clock, seconds display, editable name, and customizable typing lines.
- **Customizable Bookmarks & Backups**:
  - Organized across **AI & Research**, **Dev & Practice**, **Daily & Study**, and **Social & Chats**.
  - Toggle **Edit Links** to add, edit, reorder, or remove bookmarks, plus **Export / Import JSON** configuration and one-click reset.
- **5 Built-in Color Themes**:
  - `Slate` (Default), `Catppuccin Mocha`, `Nord Frost`, `Gruvbox Dark`, and `Cyber Emerald`.
- **Interactive Visuals**:
  - Toggleable **Background GIF**, **Interactive Particle Canvas**, and **Cartoon Buddies** pop-in companions (all settings persisted in `localStorage`).

---

## 📁 Project Structure

```text
browser-startup-Page/
├── index.html
├── README.md
└── src/
    ├── LICENSE
    ├── README.md
    ├── background.gif
    ├── script.js
    └── style.css
```

---

## 🚀 Getting Started

1. Clone the repository:
   ```bash
   git clone https://github.com/codetechie-abhay/browser_startupPage-interactive.git
   cd browser_startupPage-interactive
   ```
2. Open `index.html` in any modern browser.
3. *(Optional)* Set the local file path (or deployed GitHub Pages URL) as your browser's **Homepage** / **New Tab** page.

---

## 🛠️ Built With

- **HTML5 & CSS3** (Custom properties for multi-theme support, responsive grid, slide-over drawers)
- **Vanilla JavaScript** (`localStorage` persistence, particle canvas, Pomodoro timer, bang parser)
- **Font Awesome 6.5**

---

## 📜 License

Licensed under the MIT License — see [src/LICENSE](src/LICENSE) for details.
