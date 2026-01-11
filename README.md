# LinkedIn Post Filter

LinkedIn feed filter designed to clean your professional network from AI-generated content, certificate spam, memes, and distracting nonsense.

![LinkedIn Post Filter Banner](https://img.shields.io/badge/LinkedIn-Filter-yellow?style=for-the-badge&logo=linkedin)
![Version](https://img.shields.io/badge/version-2.0-blue?style=for-the-badge)
![Manifest](https://img.shields.io/badge/Manifest-V3-green?style=for-the-badge)

## Overview

LinkedIn Post Filter is a browser extension built to enhance your LinkedIn experience by automatically hiding posts that match specific clutter categories. It uses a keyword-based system to hide content, allowing you to focus on what truly matters in your professional feed.

### Key Features

- **AI Content Detection**: Automatically hides posts containing common AI-generated phrases and hustle-culture buzzwords.
- **Certificate Filtering**: Removes "Happy to share" certification spam to keep your feed clean.
- **Meme and Junk Filter**: Filters out low-effort memes and engagement-bait posts.
- **Manual Control**: Peek at hidden posts with a "Show Post" button or manually hide them again.
- **Real-time Customization**: Toggle filters on/off instantly via the Neo-Brutalist style popup.
- **Lightweight and Fast**: Works silently in the background with minimal performance impact.

## How It Works

The extension monitors your LinkedIn feed and scans post text against three main categories of keywords:

1. **AI / Hustle**: Phrases like "let that sink in", "game-changer", "unleash", and "tapestry of".
2. **Certificates**: Keywords like "thrilled to share", "officially earned", and "credentialed".
3. **Memes / Bait**: Common engagement tactics like "POV:", "can we talk about", and "comment below".

When a match is found, the post content is collapsed into a clean placeholder. You can always choose to see the original content if needed.

---

## Installation Guide

### For Users (Manual Load)

Since this is currently in development, you can install it manually in Chrome or any Chromium-based browser (Edge, Brave, etc.):

1. **Download or Clone** this repository to your local machine.
2. Open your browser and navigate to `chrome://extensions/`.
3. Enable **Developer mode** (usually a toggle in the top-right corner).
4. Click **Load unpacked**.
5. Select the folder where you downloaded or cloned the project.
6. The **LinkedIn Post Filter** icon should now appear in your extension bar.

---

## Tech Stack

- **Core**: JavaScript (Vanilla)
- **Manifest**: Version 3
- **Styling**: Neo-Brutalist CSS
- **Storage**: Chrome Extension Sync Storage

---

## Contributing

Contributions are welcome! If you have better keywords or want to add a new filter category:

1. Fork the Project.
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`).
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`).
4. Push to the Branch (`git push origin feature/AmazingFeature`).
5. Open a Pull Request.

---

## Author

**Divyansh Tiwari**
- Portfolio: [divyanshh.vecel.app](https://divyanshh.vecel.app/)
- GitHub: [@divyanshh](https://github.com/DivyanshTiwari20)

---

## License

This project is licensed under the MIT License - see the LICENSE file for details.

---

<p align="center">Made to keep LinkedIn professional.</p>