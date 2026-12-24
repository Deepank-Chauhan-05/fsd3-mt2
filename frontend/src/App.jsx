
import { useEffect, useState } from "react";
import "./index.css";

const API = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

function App() {
  const [events, setEvents] = useState([]);
  const [registrations, setRegistrations] = useState([]);
  const [page, setPage] = useState("Dashboard");
  const [eventForm, setEventForm] = useState({
    title: "", description: "", category: "Workshop",
    venue: "", eventDate: "", maxParticipants: ""
  });
  const [student, setStudent] = useState({
    studentName: "", rollNumber: "", email: "",
    department: "", eventId: ""
  });
  const [message, setMessage] = useState("");

  const loadData = async () => {
    try {
      const [e, r] = await Promise.all([
        fetch(`${API}/events`),
        fetch(`${API}/registrations`)
      ]);
      setEvents(await e.json());
      setRegistrations(await r.json());
    } catch {
      setMessage("Cannot connect to backend. Check that it is running.");
    }
  };

  useEffect(() => { loadData(); }, []);

  const addEvent = async (e) => {
    e.preventDefault();
    const response = await fetch(`${API}/events`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...eventForm,
        maxParticipants: Number(eventForm.maxParticipants)
      })
    });
    const data = await response.json();
    setMessage(data.message || "Event added");
    if (response.ok) {
      setEventForm({
        title: "", description: "", category: "Workshop",
        venue: "", eventDate: "", maxParticipants: ""
      });
      loadData();
    }
  };

  const deleteEvent = async (id) => {
    if (!window.confirm("Delete this event?")) return;
    const response = await fetch(`${API}/events/${id}`, {
      method: "DELETE"
    });
    const data = await response.json();
    setMessage(data.message);
    loadData();
  };

  const registerStudent = async (e) => {
    e.preventDefault();
    const response = await fetch(`${API}/registrations`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(student)
    });
    const data = await response.json();
    setMessage(data.message);
    if (response.ok) {
      setStudent({
        studentName: "", rollNumber: "", email: "",
        department: "", eventId: ""
      });
      loadData();
    }
  };

  return (
    <div>
      <header>
        <h1>Campus Event Portal</h1>
        <p>Manage events and student registrations</p>
      </header>

      <nav>
        {["Dashboard", "Events", "Register", "Registrations"].map(item => (
          <button key={item} onClick={() => {
            setPage(item);
            setMessage("");
          }}>{item}</button>
        ))}
      </nav>

      <main>
        {message && <p className="message">{message}</p>}

        {page === "Dashboard" && (
          <>
            <h2>Dashboard</h2>
            <div className="stats">
              <div className="card">
                <h3>Total Events</h3>
                <h1>{events.length}</h1>
              </div>
              <div className="card">
                <h3>Total Registrations</h3>
                <h1>{registrations.length}</h1>
              </div>
            </div>
            <h2>Recent Events</h2>
            <EventList events={events} deleteEvent={deleteEvent} />
          </>
        )}

        {page === "Events" && (
          <>
            <h2>Manage Events</h2>
            <form onSubmit={addEvent}>
              <input placeholder="Event Title" required value={eventForm.title}
                onChange={e => setEventForm({...eventForm, title:e.target.value})}/>
              <textarea placeholder="Description" required value={eventForm.description}
                onChange={e => setEventForm({...eventForm, description:e.target.value})}/>
              <select value={eventForm.category}
                onChange={e => setEventForm({...eventForm, category:e.target.value})}>
                {["Workshop","Seminar","Hackathon","Competition"].map(x=><option key={x}>{x}</option>)}
              </select>
              <input placeholder="Venue" required value={eventForm.venue}
                onChange={e => setEventForm({...eventForm, venue:e.target.value})}/>
              <label>Event Date</label>
              <input type="datetime-local" required value={eventForm.eventDate}
                onChange={e => setEventForm({...eventForm, eventDate:e.target.value})}/>
              <input type="number" min="1" placeholder="Maximum Participants" required
                value={eventForm.maxParticipants}
                onChange={e => setEventForm({...eventForm, maxParticipants:e.target.value})}/>
              <button type="submit">Add Event</button>
            </form>
            <h2>All Events</h2>
            <EventList events={events} deleteEvent={deleteEvent}/>
          </>
        )}

        {page === "Register" && (
          <>
            <h2>Student Registration</h2>
            <form onSubmit={registerStudent}>
              <input placeholder="Student Name" required value={student.studentName}
                onChange={e=>setStudent({...student,studentName:e.target.value})}/>
              <input placeholder="Roll Number" required value={student.rollNumber}
                onChange={e=>setStudent({...student,rollNumber:e.target.value})}/>
              <input type="email" placeholder="Email" required value={student.email}
                onChange={e=>setStudent({...student,email:e.target.value})}/>
              <input placeholder="Department" required value={student.department}
                onChange={e=>setStudent({...student,department:e.target.value})}/>
              <select required value={student.eventId}
                onChange={e=>setStudent({...student,eventId:e.target.value})}>
                <option value="">Select Event</option>
                {events.map(ev=><option key={ev._id} value={ev._id}>{ev.title}</option>)}
              </select>
              <button type="submit">Register Student</button>
            </form>
          </>
        )}

        {page === "Registrations" && (
          <>
            <h2>All Student Registrations</h2>
            <table>
              <thead><tr>
                <th>Name</th><th>Roll Number</th><th>Email</th>
                <th>Department</th><th>Event</th>
              </tr></thead>
              <tbody>
                {registrations.map(r=><tr key={r._id}>
                  <td>{r.studentName}</td>
                  <td>{r.rollNumber}</td>
                  <td>{r.email}</td>
                  <td>{r.department}</td>
                  <td>{r.eventId?.title || "Event unavailable"}</td>
                </tr>)}
              </tbody>
            </table>
          </>
        )}
      </main>

      <footer>© 2026 Campus Event Portal | Deepank Chauhan | 2500320100418</footer>
    </div>
  );
}

function EventList({events, deleteEvent}) {
  if (!events.length) return <p>No events available.</p>;
  return <div className="event-list">
    {events.map(ev=><div className="card" key={ev._id}>
      <h3>{ev.title}</h3>
      <p>{ev.description}</p>
      <p><b>Category:</b> {ev.category}</p>
      <p><b>Venue:</b> {ev.venue}</p>
      <p><b>Date:</b> {new Date(ev.eventDate).toLocaleString()}</p>
      <p><b>Maximum Participants:</b> {ev.maxParticipants}</p>
      <button className="delete" onClick={()=>deleteEvent(ev._id)}>Delete</button>
    </div>)}
  </div>;
}

export default App;
