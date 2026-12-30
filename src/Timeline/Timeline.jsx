import { useState } from "react";
import { FiPhone, FiMessageSquare, FiVideo } from "react-icons/fi";

const Timeline = () => {
  const [data] = useState(() => JSON.parse(localStorage.getItem("timeline") || "[]"));
  const [filter, setFilter] = useState("All");

  const filteredData =
    filter === "All"
      ? data
      : data.filter((item) => item.type === filter);

  return (
    <div className="min-h-[70vh] bg-[#f7f9fc] px-4 py-8">
      <div className="max-w-2xl mx-auto">
        <div className="mb-3">
          <h1 className="text-2xl font-bold text-slate-800 mb-2">Timeline</h1>
          <select
            className="select select-bordered select-sm w-52 bg-white border-slate-200 text-slate-600"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            aria-label="Filter timeline"
          >
            <option value="All">Filter timeline</option>
            <option value="Call">Call</option>
            <option value="Text">Text</option>
            <option value="Video">Video</option>
          </select>
        </div>

        <div className="space-y-2">
          {filteredData.length === 0 ? (
            <p className="rounded-md border border-slate-200 bg-white px-3 py-3 text-sm text-slate-500">
              No data found
            </p>
          ) : (
            filteredData.map((item) => (
              <div
                key={item.id}
                className="flex items-center gap-3 rounded-md border border-slate-200 bg-white px-3 py-2.5 shadow-sm"
              >
                <div className="text-lg text-slate-600">
                  {item.type === "Call" && <FiPhone />}
                  {item.type === "Text" && <FiMessageSquare />}
                  {item.type === "Video" && <FiVideo />}
                </div>

                <div>
                  <p className="text-sm text-slate-600">
                    <span className="font-semibold text-[#244D3F]">{item.type}</span>
                    {item.name ? ` with ${item.name}` : ""}
                  </p>
                  <p className="text-xs text-slate-500">{item.date}</p>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default Timeline;