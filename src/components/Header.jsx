import { format } from "date-fns";

function Header({ currentDate, setCurrentDate }) {
  return (
    <div className="flex justify-between items-center mb-2">
      <button
        onClick={() =>
          setCurrentDate(
            new Date(
              currentDate.getFullYear(),
              currentDate.getMonth() - 1
            )
          )
        }
        className="px-2 py-1 bg-gray-200 rounded"
      >
        ◀
      </button>

      <h2 className="font-bold">
        {format(currentDate, "MMMM yyyy")}
      </h2>

      <button
        onClick={() =>
          setCurrentDate(
            new Date(
              currentDate.getFullYear(),
              currentDate.getMonth() + 1
            )
          )
        }
className="px-3 py-1 rounded-lg bg-white/10 backdrop-blur-md border border-white/20 hover:bg-white/20 transition"      >
        ▶
      </button>
    </div>
  );
}

export default Header;