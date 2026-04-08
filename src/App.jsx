import { useState, useEffect } from "react";
import { format } from "date-fns";
import Header from "./components/Header";
import Calendar from "./components/Calendar";
import NotesPanel from "./components/NotesPanel";

function App() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);
  const [notes, setNotes] = useState({});
  const [selectedDay, setSelectedDay] = useState(null);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("notes")) || {};
    setNotes(saved);
  }, []);

  const handleDateClick = (day) => {
    setSelectedDay(day);

    if (!startDate || (startDate && endDate)) {
      setStartDate(day);
      setEndDate(null);
    } else {
      if (day < startDate) {
        setStartDate(day);
      } else {
        setEndDate(day);
      }
    }
  };

  const handleNoteChange = (e) => {
    if (!selectedDay) return;

    const key = format(selectedDay, "yyyy-MM-dd");

    const updated = {
      ...notes,
      [key]: e.target.value,
    };

    setNotes(updated);
    localStorage.setItem("notes", JSON.stringify(updated));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-gray-900 to-black flex items-center justify-center p-4 text-white">
      <div className="bg-white/10 backdrop-blur-lg shadow-2xl rounded-2xl overflow-hidden w-full max-w-md border border-white/20">
        {/* IMAGE */}
        <div className="relative h-64 group overflow-hidden">
          <img
    src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee"
    className="w-full h-full object-cover"
  />

  {/* DARK OVERLAY (optional for readability) */}
  <div className="absolute inset-0 bg-black/40"></div>

  {/* DIAGONAL SHAPE */}
  <div className="absolute bottom-0 left-0 w-full h-24 bg-gradient-to-r from-blue-500 to-indigo-600 clip-path-diagonal"></div>

  {/* TEXT */}
  <div className="absolute bottom-4 right-4 text-white text-right">
    <p className="text-sm opacity-80">{format(currentDate, "yyyy")}</p>
    <h2 className="text-2xl font-bold tracking-wide">
      {format(currentDate, "MMMM")}
    </h2>
  </div>
        </div>

        {/* NOTES */}
        <NotesPanel
          selectedDay={selectedDay}
          value={
            selectedDay ? notes[format(selectedDay, "yyyy-MM-dd")] || "" : ""
          }
          onChange={handleNoteChange}
        />

        {/* CALENDAR */}
        <div className="p-4">
          <Header currentDate={currentDate} setCurrentDate={setCurrentDate} />

          <Calendar
            currentDate={currentDate}
            startDate={startDate}
            endDate={endDate}
            handleDateClick={handleDateClick}
          />
        </div>
        <p className="text-center text-xs mt-3 text-gray-400">
          Built by Prashant Kumar 🚀
        </p>
      </div>
    </div>
  );
}

export default App;
