# 🌸 Calc-cute-lator

A cute pastel calculator web app with a **Python Flask backend** and a vanilla JS frontend. Built as a learning project to understand how frontend and backend systems communicate via REST APIs.

---

## 🖼️ Preview

A pastel pink/purple glassmorphism calculator that sends every calculation to a Python Flask server and displays the result.

---

## 🧰 Tech Stack

| Layer | Technology |
|---|---|
| Frontend | HTML, CSS, Vanilla JavaScript |
| Backend | Python, Flask |
| Communication | REST API (JSON over HTTP) |
| Styling | CSS Glassmorphism, Google Fonts (Nunito) |

---

## 📁 Project Structure

```
calculator-app/
│
├── backend/
│   ├── app.py              ← Flask server with /calculate endpoint
│   ├── calculator.py       ← Pure calculation logic
│   └── requirements.txt    ← Python dependencies
│
├── frontend/
│   ├── index.html          ← Calculator UI
│   ├── style.css           ← Pastel glassmorphism design
│   └── script.js           ← Fetch API calls to backend
│
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites
- Python 3.8+
- pip

### 1. Clone the repository
```bash
git clone https://github.com/your-username/calculator-app.git
cd calculator-app
```

### 2. Set up the Python environment
```bash
cd backend
python -m venv venv

# Activate (Mac/Linux):
source venv/bin/activate

# Activate (Windows):
venv\Scripts\activate

pip install -r requirements.txt
```

### 3. Run the Flask server
```bash
python app.py
# Server starts at http://127.0.0.1:5000
```

### 4. Open the frontend
Open `frontend/index.html` in your browser (double-click or drag into Chrome).

> ⚠️ Keep the Flask terminal running while using the app.

---

## 🔌 API Reference

### `POST /calculate`

Performs a calculation and returns the result.

**Request Body:**
```json
{
  "num1": 5,
  "operator": "+",
  "num2": 3
}
```

**Success Response:**
```json
{
  "result": 8
}
```

**Error Response** (e.g. divide by zero):
```json
{
  "error": "Cannot divide by zero!"
}
```

**Supported operators:** `+`, `-`, `*`, `/`, `%`

---

## 💡 What I Learned

- How to build a **REST API** with Flask
- How the **frontend and backend communicate** using JSON over HTTP
- How to use the **Fetch API** in JavaScript to call a backend
- What **CORS** is and why it's needed for local development
- How to structure a **full-stack project** with separated concerns
- How to handle **errors** on both the frontend and backend

---

## 🗺️ Roadmap / Future Ideas

- [ ] Add calculation history (saved to a file or SQLite DB)
- [ ] Deploy backend to [Render](https://render.com) (free)
- [ ] Upgrade to FastAPI for async support and auto-generated API docs
- [ ] Migrate to a Sentiment Analyzer or ML model serving app

---

## 📄 License

MIT License — feel free to use and modify.