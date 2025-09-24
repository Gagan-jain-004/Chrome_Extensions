Here’s a clean and complete **README.md** for your Chrome Extension project that fetches random jokes using the [icanhazdadjoke](https://icanhazdadjoke.com/) API:

---

## 😂 Random Jokes Chrome Extension

This lightweight Chrome Extension fetches and displays a random dad joke using the [icanhazdadjoke.com](https://icanhazdadjoke.com/) API. Perfect for a quick laugh while browsing!

---

### 📦 Features

- Fetches a random joke from the API
- Displays it in a popup
- Simple and clean UI
- No external dependencies

---

### 🛠️ Installation (Local Setup)

1. **Clone the repository**  
   ```bash
   git clone https://github.com/Gagan-jain-004/Chrome_Extensions.git
   cd Chrome_Extensions
   ```

2. **Ensure these files exist:**
   ```
   ├── popup.html
   ├── script.js
   ├── style.css
   ├── logo.png
   └── manifest.json
   ```

3. **Open Chrome and go to:**
   ```
   chrome://extensions/
   ```

4. **Enable Developer Mode** (top right corner)

5. **Click “Load unpacked”** and select the folder containing your extension

6. **Click the extension icon** in the toolbar → Enjoy your joke!

---

### 📁 File Overview

| File          | Purpose                                      |
|---------------|----------------------------------------------|
| `manifest.json` | Declares extension metadata and permissions |
| `popup.html`    | UI layout for the popup                     |
| `script.js`     | Fetches and displays the joke               |
| `logo.png`      | Icon for the extension                      |
| `style.css`     | Styling for the popup page                      |

---

### 🔍 How It Works

- On popup open, `script.js` sends a `fetch` request to the joke API.
- The response is parsed and injected into the `#jokeElement` div.
- If the API fails or the element is missing, errors are logged in the console.

---
