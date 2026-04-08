import { format } from "date-fns";

function DayCell({ day, onClick, className }) {
  return (
    <div
      onClick={onClick}
      className={`h-10 flex items-center justify-center rounded-lg cursor-pointer 
transition-all duration-300 ease-in-out 
hover:scale-110 hover:shadow-lg ${className}`}
    >
      {format(day, "d")}
      
    </div>
  );
}

export default DayCell;