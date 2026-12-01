# spotify-clone
🎧 Spotify-Inspired Music Player

A web-based music player inspired by Spotify, built using HTML, CSS, and JavaScript. Developed as a hands-on project while learning JavaScript, exploring DOM manipulation, asynchronous programming, and browser audio functionality.

✨ Features
- 🎵 Dynamic Song Loading – Fetches songs directly from album directories.
- 💿 Album Cards – Dynamically generates album cards using JavaScript.
- ▶️ Playback Controls – Play and pause songs.
- ⏭️ Track Navigation – Switch between previous and next songs.
- ⏱️ Interactive Seekbar – View playback progress and seek through tracks.
- 🔊 Volume Controls – Mute and unmute audio.
- 📂 Multiple Playlists – Browse and switch between different music categories.
- 📱 Responsive Interface – Spotify-inspired user interface.

🛠️ Built With

Technology| Purpose
HTML5| Structure and content
CSS3| Styling and responsive layout
JavaScript| Dynamic functionality and interactivity
Fetch API| Retrieving directory listings and album information
HTML Audio API| Music playback and audio controls

-->📁 Project Structure

spotify-clone/
│
├── index.html
├── style.css
├── script.js
│
├── assets/
│   ├── icons/
│   └── images/
│
└── songs/
    ├── Chill/
    │   ├── info.json
    │   ├── cover.jpg
    │   └── *.mp3
    │
    ├── English/
    ├── Gym/
    └── Love/

Each album directory contains:

- "info.json" – Album heading and description.
- "cover.jpg" – Album artwork.
- ".mp3" files – Songs available in the album.

🚀 Run Locally

1. Clone the repository

git clone https://github.com/DevMaazCodes/spotify-clone.git

2. Navigate to the project directory

cd spotify-clone

3. Start a local web server

The project relies on fetching directory listings, so it needs a server that supports directory indexing (such as Apache with "Options +Indexes" enabled).

4. Open the project

Visit your local server URL in a browser.

«Note: Opening "index.html" directly using "file://" will not work correctly because the project uses the Fetch API. Your hosting environment must also allow directory listings for the album and song fetching functionality.»

🧠 What I Learned

Building this project helped me understand and apply:

- JavaScript fundamentals and functions.
- DOM manipulation and dynamic element creation.
- Asynchronous JavaScript ("async/await").
- Fetch API and HTTP responses.
- Event listeners and event delegation.
- Browser Audio API.
- Debugging and deploying frontend applications.

🎯 Purpose

This project was built to apply my JavaScript knowledge through a practical project rather than just learning concepts theoretically. It represents one of my first steps into frontend development.

👨‍💻 Author

Maaz

- GitHub: "@DevMaazCodes" (https://github.com/DevMaazCodes)
- Live Project: "Spotify-Inspired Music Player" (https://spotify.free.je/)

---

⭐ If you like this project, consider giving the repository a star!

This is an educational project inspired by Spotify. It is not affiliated with or endorsed by Spotify.
