# Campus Event Registration System

A full-stack web application developed as part of the Full Stack Development MT2 practical examination. It allows administrators to manage campus events and students to register for available events.

## 🚀 Live Deployment

- **Frontend:** https://campus-event-frontend-o43x.onrender.com
- **Backend API:** https://campus-event-backend-66ef.onrender.com
- **Events API:** https://campus-event-backend-66ef.onrender.com/api/events
- **Registrations API:** https://campus-event-backend-66ef.onrender.com/api/registrations

## 🛠️ Tech Stack

**Frontend**
- React.js
- Vite
- JavaScript
- CSS

**Backend**
- Node.js
- Express.js
- REST API

**Database**
- MongoDB Atlas
- Mongoose

## ✨ Features

### Dashboard
- Displays total events.
- Displays total student registrations.
- Shows recently added events.

### Event Management
- Add new campus events.
- View all available events.
- Delete existing events.
- Event categories: Workshop, Seminar, Hackathon and Competition.

### Student Registration
- Register students for campus events.
- Collect student name, roll number, email and department.
- Select an event from available events.
- Prevent duplicate registrations for the same event.
- Validate event availability and participant capacity.

### Registration Management
- View all student registrations.
- Display student details and associated event information.

## 📂 Project Structure

```text
fsd3-mt2/
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── .env.example
│   ├── server.js
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── .env.example
│   └── package.json
│
├── .gitignore
└── README.md
```

## ⚙️ Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/YOUR-GITHUB-USERNAME/fsd3-mt2.git
cd fsd3-mt2
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Start the backend:

```bash
npm run dev
```

Backend runs at:

`http://localhost:5000`

### 3. Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
```

Create a `.env` file inside the frontend folder:

```env
VITE_API_URL=http://localhost:5000/api
```

Start the frontend:

```bash
npm run dev
```

Frontend runs at:

`http://localhost:5173`

## 🔗 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/events` | Create a new event |
| GET | `/api/events` | Get all events |
| DELETE | `/api/events/:id` | Delete an event |
| POST | `/api/registrations` | Register a student |
| GET | `/api/registrations` | Get all registrations |

## 🗄️ Database

- Database Name: `CampusEventDB`
- Collections: `events`, `registrations`
- ODM: Mongoose

## 👨‍💻 Developed By

**Deepank Chauhan**

**Roll Number:** 2500320100418

**Course:** Full Stack Development

**GitHub:** https://github.com/Deepank-Chauhan-05

---

*This project was developed for academic purposes as part of the Full Stack Development MT2 practical examination.*