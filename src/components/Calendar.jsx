import {
  startOfMonth,
  endOfMonth,
  eachDayOfInterval,
  getDay,
  format,
} from "date-fns";
import DayCell from "./DayCell";

function Calendar({
  currentDate,
  startDate,
  endDate,
  handleDateClick,
}) {
  const start = startOfMonth(currentDate);
  const end = endOfMonth(currentDate);
  const days = eachDayOfInterval({ start, end });

  const getClass = (day) => {
    const formatted = format(day, "yyyy-MM-dd");

    if (startDate && format(startDate, "yyyy-MM-dd") === formatted)
      return "bg-gradient-to-r from-green-400 to-emerald-600 text-white shadow-md";
    if (endDate && format(endDate, "yyyy-MM-dd") === formatted)
      return "bg-gradient-to-r from-red-400 to-pink-500 text-white shadow-md";

    if (startDate && endDate && day > startDate && day < endDate)
      return "bg-blue-500/20 backdrop-blur-sm";

    return "hover:bg-white/20 text-white";
  };

  return (
    <>
      <div className="grid grid-cols-7 text-xs mb-2 text-gray-500">
        {["MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN"].map((d) => (
          <div key={d}>{d}</div>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-2">
        {Array.from({ length: (getDay(start) + 6) % 7 }).map((_, i) => (
          <div key={"empty-" + i}></div>
        ))}

        {days.map((day) => (
          <DayCell
            key={day}
            day={day}
            onClick={() => handleDateClick(day)}
            className={getClass(day)}
          />
        ))}
      </div>
    </>
  );
}

export default Calendar;