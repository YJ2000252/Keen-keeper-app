import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { FiPhone, FiMessageSquare, FiVideo } from "react-icons/fi";
import { MdOutlineArchive } from "react-icons/md";
import { LuAlarmClock } from "react-icons/lu";
import { RiDeleteBin6Line } from "react-icons/ri";
import { Link } from "react-router-dom";
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import ErrorPage from "../ErrorPage/ErrorPage";

const ShowDetails = () => {
  const { id } = useParams();
  const [lookup, setLookup] = useState({ id: null, status: "loading", friend: null });

  useEffect(() => {
    const controller = new AbortController();

    const loadFriend = async () => {
      try {
        const response = await fetch("/friends.json", { signal: controller.signal });
        if (!response.ok) {
          throw new Error(`Friends request failed with status ${response.status}`);
        }

        const data = await response.json();
        const friend = data.find((item) => item.id === Number(id));
        setLookup({ id, status: friend ? "ready" : "not-found", friend });
      } catch (error) {
        if (error.name !== "AbortError") {
          console.error("Unable to load friend details:", error);
          setLookup({ id, status: "error", friend: null });
        }
      }
    };

    loadFriend();
    return () => controller.abort();
  }, [id]);

  if (lookup.id !== id || lookup.status === "loading") {
    return (
      <div className="flex min-h-[70vh] items-center justify-center" role="status" aria-label="Loading friend">
        <span className="loading loading-spinner loading-lg text-[#244D3F]"></span>
      </div>
    );
  }

  if (lookup.status === "not-found") {
    return <ErrorPage />;
  }

  if (lookup.status === "error") {
    return (
      <div className="flex min-h-[70vh] flex-col items-center justify-center gap-3 px-4 text-center" role="alert">
        <p className="text-red-700">Unable to load this friend. Please try again.</p>
        <Link to="/" className="text-[#244D3F] underline">Return home</Link>
      </div>
    );
  }

  const { friend } = lookup;

  const statusColor = {
    "overdue": "bg-red-500",
    "almost due": "bg-yellow-400",
    "on-track": "bg-green-500",
  };


  const handleAction = (type) => {
  const newEntry = {
    id: Date.now(),
    type: type,
    name: friend.name,
    
    date: new Date().toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    }),
    title: `${type} with ${friend.name}`
  };

//   localStorage.removeItem("timeline");
 
  const existing = JSON.parse(localStorage.getItem("timeline") || "[]");
  localStorage.setItem("timeline", JSON.stringify([newEntry, ...existing]));
  toast.success(`${type} with ${friend.name}`);
  };

  return (
    <>
    <div className="min-h-[70vh] bg-[#f7f9fc]">
    <div className="mx-auto grid max-w-6xl min-w-0 grid-cols-1 gap-6 px-4 py-8 md:grid-cols-12">

      
      <div className="md:col-span-4 space-y-4">

        
        <div className="bg-white p-5 rounded-xl shadow-sm text-center border border-slate-100">
          <img
            src={friend.picture}
            alt={friend.name}
            className="w-16 h-16 rounded-full mx-auto mb-2"
          />

          <h2 className="inline-block rounded-full bg-[#244D3F] px-3 py-1 font-semibold text-sm text-white">{friend.name}</h2>

          <span
            className={`text-[10px] px-2 py-0.5 text-white rounded-full mt-1 inline-block ${statusColor[friend.status]}`}
          >
            {friend.status}
          </span>

          <div className="flex justify-center gap-1 mt-1 flex-wrap">
            {friend.tags.map((tag, i) => (
              <span
                key={i}
                className="text-[10px] bg-[#244D3F] text-white px-2 py-0.5 rounded-full"
              >
                {tag}
              </span>
            ))}
          </div>

          <p className="text-xs text-gray-500 mt-2 italic">
            "{friend.bio}"
          </p>

          <p className="text-[10px] text-gray-400 mt-1">
            {friend.email}
          </p>
        </div>

        
        <div className="space-y-3">

          <button className="flex items-center gap-2 w-full border border-slate-200 bg-white rounded-lg px-4 py-2 text-sm text-slate-700 hover:bg-slate-50">
            <LuAlarmClock /> Snooze 2 Weeks
          </button>

          <button className="flex items-center gap-2 w-full border border-slate-200 bg-white rounded-lg px-4 py-2 text-sm text-slate-700 hover:bg-slate-50">
            <MdOutlineArchive /> Archive
          </button>

          <button className="flex items-center gap-2 w-full border border-slate-200 bg-white rounded-lg px-4 py-2 text-sm text-red-500 hover:bg-red-50">
            <RiDeleteBin6Line /> Delete
          </button>

        </div>
      </div>

     
      <div className="md:col-span-8 space-y-9">

       
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="bg-white rounded-xl p-5 text-center shadow-sm border border-slate-100">
            <h3 className="text-xl font-bold text-[#244D3F]">
              {friend.days_since_contact}
            </h3>
            <p className="text-xs text-gray-500">Days Since Contact</p>
          </div>

          <div className="bg-white rounded-xl p-5 text-center shadow-sm border border-slate-100">
            <h3 className="text-xl font-bold text-[#244D3F]">
              {friend.goal}
            </h3>
            <p className="text-xs text-gray-500">Goal (Days)</p>
          </div>

          <div className="bg-white rounded-xl p-5 text-center shadow-sm border border-slate-100">
            <h3 className="text-lg font-bold text-[#244D3F]">
              {friend.next_due_date}
            </h3>
            <p className="text-xs text-gray-500">Next Due</p>
          </div>
        </div>

        
        <div className="bg-white rounded-xl px-5 py-4 shadow-sm border border-slate-100 flex justify-between items-center">
          <div>
            <h3 className="text-sm font-semibold text-[#244D3F]">Relationship Goal</h3>
            <p className="text-xs text-gray-500 py-3">
              Connect every{" "}
              <span className="font-semibold">{friend.goal}</span> days
            </p>
          </div>

          <button className="text-xs border px-3 py-1 rounded-md hover:bg-gray-100">
            Edit
          </button>
        </div>

        
        <div className="bg-white rounded-xl p-4 shadow-sm border border-slate-100">
          <h3 className="text-sm font-semibold text-[#244D3F] mb-3">Quick Check-In</h3>

          <div className="grid grid-cols-3 gap-3">

            <button onClick=  {() => handleAction("Call")} className="border border-slate-200 bg-[#f7f9fc] text-slate-700 rounded-xl py-5 flex flex-col items-center hover:bg-slate-100">
              <FiPhone size={18} />
              <span className="text-xs mt-1">Call</span>
            </button>

            <button onClick={() => handleAction("Text")} className="border border-slate-200 bg-[#f7f9fc] text-slate-700 rounded-xl py-5 flex flex-col items-center hover:bg-slate-100">
              <FiMessageSquare size={18} />
              <span className="text-xs mt-1">Text</span>
            </button>

            <button onClick={() => handleAction("Video")} className="border border-slate-200 bg-[#f7f9fc] text-slate-700 rounded-xl py-5 flex flex-col items-center hover:bg-slate-100">
              <FiVideo size={18} />
              <span className="text-xs mt-1">Video Call</span>
            </button>

          </div>
        </div>

      </div>
      
    </div>
    </div>
    <ToastContainer position="top-right" autoClose={2000} />
    </>
  );
};


export default ShowDetails;