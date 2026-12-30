import { useEffect, useState } from 'react';
import Card from "../card/Card";
import { IoMdAdd } from "react-icons/io";

const HomePage = () => {
    const [friends, setFriends] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [loadError, setLoadError] = useState("");
    const [timelineCount] = useState(() => {
        const stored = JSON.parse(localStorage.getItem("timeline") || "[]");
        const now = new Date();

        return stored.filter(item => {
            const itemDate = new Date(item.date);
            return itemDate.getMonth() === now.getMonth() &&
                itemDate.getFullYear() === now.getFullYear();
        }).length;
    });

    useEffect(() => {
        const controller = new AbortController();

        const loadFriends = async () => {
            try {
                const response = await fetch("/friends.json", { signal: controller.signal });
                if (!response.ok) {
                    throw new Error(`Friends request failed with status ${response.status}`);
                }

                const data = await response.json();
                if (!Array.isArray(data)) {
                    throw new Error("Friends data must be a JSON array");
                }

                setFriends(data);
            } catch (error) {
                if (error.name !== "AbortError") {
                    console.error("Unable to load friends:", error);
                    setLoadError("Unable to load your friends. Please refresh the page to try again.");
                }
            } finally {
                if (!controller.signal.aborted) {
                    setIsLoading(false);
                }
            }
        };

        loadFriends();
        return () => controller.abort();
    }, []);

    if (isLoading) {
        return (
            <div className="flex min-h-[70vh] items-center justify-center" role="status" aria-label="Loading friends">
                <span className="loading loading-spinner loading-lg text-[#244D3F]"></span>
            </div>
        );
    }

    if (loadError) {
        return (
            <div className="flex min-h-[70vh] items-center justify-center px-4 text-center text-red-700" role="alert">
                {loadError}
            </div>
        );
    }

    const totalFriends = friends.length;
    const onTrack = friends.filter(friend => friend.status === "on-track").length;
    const needAttention = friends.filter(
        friend => friend.status === "overdue" || friend.status === "almost due"
    ).length;

  return (
    <div className="min-w-0 bg-[#F5F7F6] py-16 px-4">

     
      <div className="max-w-4xl mx-auto text-center space-y-4">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-800">
          Friends to keep close in your life
        </h1>

        <p className="text-gray-500 text-sm md:text-base max-w-2xl mx-auto">
          Your personal shelf of meaningful connections. Browse, tend, and nurture the
          relationships that matter most.
        </p>

        <button className="btn bg-[#244D3F] text-white px-6 mt-3">
          <IoMdAdd />Add a Friend
        </button>
      </div>

      <div className="max-w-5xl mx-auto mt-10 grid grid-cols-2 md:grid-cols-4 gap-4">

        <div className="bg-white rounded-xl shadow p-6 text-center hover:shadow-lg">
          <h3 className="text-2xl font-bold text-[#244D3F]">{totalFriends}</h3>
          <p className="text-sm text-gray-500 mt-1">Total Friends</p>
        </div>

        <div className="bg-white rounded-xl shadow p-6 text-center hover:shadow-lg">
          <h3 className="text-2xl font-bold text-[#244D3F]">{onTrack}</h3>
          <p className="text-sm text-gray-500 mt-1">On Track</p>
        </div>

        <div className="bg-white rounded-xl shadow p-6 text-center hover:shadow-lg">
          <h3 className="text-2xl font-bold text-[#244D3F]">{needAttention}</h3>
          <p className="text-sm text-gray-500 mt-1">Need Attention</p>
        </div>

        <div className="bg-white rounded-xl shadow p-6 text-center hover:shadow-lg">
          <h3 className="text-2xl font-bold text-[#244D3F]">{timelineCount}</h3>
          <p className="text-sm text-gray-500 mt-1">Interactions This Month</p>
        </div>

      </div>

      <div className="max-w-6xl mx-auto mt-10 px-4">
        <h2 className="text-xl font-semibold mb-6">Your Friends</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {
            friends.map(friend => (
              <Card key={friend.id} friend={friend} />
            ))
          }
        </div>
      </div>





    </div>
  );
};

export default HomePage;