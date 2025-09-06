import React, { useEffect, useState } from "react";

export default function LeaderboardScreen() {
  const [top3, setTop3] = useState([]);
  const [top10, setTop10] = useState([]);

  useEffect(() => {
    async function fetchData() {
      const top3Users = await getTop3();
      const top10Users = await getLeaderboard();
      setTop3(top3Users);
      setTop10(top10Users);
    }
    fetchData();
  }, []);

  const handleClaim = async () => {
    await claimDailyReward();
    // refresh leaderboard after claiming
    const top3Users = await getTop3();
    const top10Users = await getLeaderboard();
    setTop3(top3Users);
    setTop10(top10Users);
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold">Leaderboard</h1>
      <button
        onClick={handleClaim}
        className="bg-green-600 text-white px-4 py-2 rounded-lg mt-4"
      >
        Claim Daily Coin
      </button>

      <div className="mt-6">
        <h2 className="font-semibold">Top 3 Users</h2>
        <ul>
          {top3.map((user, i) => (
            <li key={user.id}>
              🏆 {i + 1}. {user.name} — {user.coins} coins
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-6">
        <h2 className="font-semibold">Top 10 Users</h2>
        <ul>
          {top10.map((user, i) => (
            <li key={user.id}>
              {i + 1}. {user.name} — {user.coins} coins
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
