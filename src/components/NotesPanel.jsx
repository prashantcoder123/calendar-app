function NotesPanel({ value, onChange, selectedDay }) {
  return (
    <div className="p-4 border-b">
      <textarea
        value={value}
        onChange={onChange}
        placeholder={
          selectedDay
            ? "Write note..."
            : "Select a date first"
        }
className="w-full p-3 rounded-lg bg-white/10 backdrop-blur-md border border-white/20 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400"      />
    </div>
  );
}

export default NotesPanel;