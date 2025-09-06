
"use client";

import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getLeaderboard, getTop3 } from "@/components/leaderboardService";
import { claimDailyReward } from "@/components/rewardService";
import { useUser } from "@/contexts/user-context";

export default function LeaderboardScreen() {
  const [leaderboard, setLeaderboard] = useState([]);
  const [top3, setTop3] = useState([]);
  const { user } = useUser();

  useEffect(() => {
    async function fetchData() {
      const board = await getLeaderboard();
      const top = await getTop3();
      setLeaderboard(board);
      setTop3(top);
    }
    fetchData();
  }, []);

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-3xl font-bold mb-4">Leaderboard</h1>

      {/* Claim Button */}
      <Button onClick={claimDailyReward} className="mb-4" disabled={!user}>
        Claim Daily Coin
      </Button>

      {/* Top 3 Users */}
      <Card className="mb-4">
        <CardHeader>
          <CardTitle>Top 3 Users</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-3 gap-4 text-center">
            {top3.map((user, index) => (
              <div key={user.id} className="p-4 border rounded-lg">
                <p className="text-2xl font-bold">{index + 1}</p>
                <p className="text-lg">{user.name}</p>
                <p className="text-yellow-500">{user.coins} coins</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Top 10 Users */}
      <Card>
        <CardHeader>
          <CardTitle>Top 10 Users</CardTitle>
        </CardHeader>
        <CardContent>
          <ul>
            {leaderboard.map((user, index) => (
              <li key={user.id} className="flex justify-between items-center p-2 border-b">
                <span>{index + 1}. {user.name}</span>
                <span>{user.coins} coins</span>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}
