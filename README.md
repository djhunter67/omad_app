# Weight Tracker App

📱 **Android Application** | 🛠️ Easy to Extend | 🍎 Tracking Your Fasting Journey!

## Table of Contents
- [Getting Started](#getting-started)
- [Building the Backend](#building-the-backend)
- [Frontend Implementation](#frontend-implementation)
- [Authentication Guide](#authentication-guide)
- [FAQ](#faq)
- [License](#license)

---

## Getting Started

### 1. Set Up Development Environment
- Install Android Studio for emulator/device access.
- Clone the repo:
  ```bash
  git clone https://github.com/yourusername/weight-tracker.git
  ```

### 2. Install Dependencies
**Backend (Rust):**
```bash
./omad_backend
```

**Frontend (Cordova):**
Ensure Cordova CLI is installed globally.

---

## Building the Backend

### 1. Start the Server
```bash
cargo run --release
```

### 2. Endpoints
| Method | URL               | Description                |
|--------|-------------------|----------------------------|
| POST   | `/login`          | Get JWT token             |
| POST   | `/weight`         | Update current weight     |
| GET    | `/weight`         | Get current weight        |

---

## Frontend Implementation

### 1. HTMX Integration
- Include HTMX in `index.html`:
  ```html
  <script src="https://cdn.jsdelivr.net/npm/htmx@1.4.1/dist/htmx.min.js"></script>
  ```

### 2. Weight Logging Widget
```html
<div class="weight-form">
  <input type="number" id="weightInput" step="0.1" required>
  <button onclick="logWeight()">Log Weight</button>
  <div id="result"></div>
</div>

<script>
function logWeight() {
  fetch(`/weight?token=${getTokenFromStorage()}`)
    .then(res => res.json())
    .then(data => updateUI(data));
}
</script>
```

---

## Authentication Guide  

### 1. Obtain JWT
- POST to `/login` with `{ "username": "admin", "password": "secret" }`  
  ```bash
  curl -X POST -H "Content-Type: application/json" \
    -d '{"username":"admin","password":"secret"}' \
    http://localhost:8080/login
  ```

### 2. Include Token in Requests
Add to headers:  
```javascript
fetch(url, {
  headers: {
    "Authorization": "Bearer YOUR_JWT_TOKEN"
  }
})
```

---

## FAQ

### Q: How to change the logging interval?
A: Modify the `setInterval` value in the frontend JS (currently 12 hours).

### Q: Where to store user sessions?
A: Currently uses in-memory storage (replace with DB for persistence).

### Q: Can I use other weight units?
A: Yes! Modify the frontend input to accept kg/lb or add unit conversion.

---

## License
MIT License. Use icons from [Octicons](https://github.com/FortAwesome/FontAwesome) for UI.

![License badge](https://img.shields.io/badge/License-MIT-yellow.svg)

---

## Screenshots (Optional)
![Weight form screenshot](https://via.placeholder.com/400x200?text=Weight+Input+Form)
![Dashboard showing 65.5kg](https://via.placeholder.com/400x200?text=Current+Weight:+65.5kg)

---

## Contact  
Reach out to [your email] for questions or suggestions!

--- 

This README uses emojis sparingly for clarity. Images are placeholders; replace with actual screenshots or icons as needed.
