# MediCare (AngularJS + Node + MongoDB)

## Run Backend
```bash
cd backend
npm install
npm start
```

MongoDB default URL: `mongodb://127.0.0.1:27017/medicare`

## Use Frontend
Open the files in `frontend/` in your browser:
- `signup.html` → register (saved in MongoDB)
- `login.html` → login (checks MongoDB)
- `appointment.html` → book appointment (saved in MongoDB)

> Tip: If your browser blocks requests due to CORS when opening files directly,
run a simple static server in the `frontend` folder:
```bash
# Option A: Python 3
python -m http.server 5500

# Option B: Node (http-server)
npx http-server -p 5500
```
Then visit `http://localhost:5500/signup.html`.
