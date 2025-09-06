
"use client";

import React from "react";
import { Button } from "@/components/ui/button";
import { claimDailyReward } from "@/lib/rewardService";
import { useUser } from "@/contexts/user-context";

export default function LeaderboardScreen() {
  const { user } = useUser();

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-3xl font-bold mb-4">Leaderboard</h1>
      
      <Button onClick={claimDailyReward} className="mb-4" disabled={!user}>
        Claim Daily Coin
      </Button>
    </div>
  );
}
