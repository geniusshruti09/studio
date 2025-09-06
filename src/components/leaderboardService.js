// leaderboardService.js
import { getFirebaseServices } from "@/lib/firebase";
import { collection, query, orderBy, limit, getDocs } from "firebase/firestore";


export async function getLeaderboard() {
  const { db } = await getFirebaseServices();
  const q = query(
    collection(db, "users"),
    orderBy("coins", "desc"),
    limit(10)
  );
  const querySnapshot = await getDocs(q);

  const leaderboard = [];
  querySnapshot.forEach((doc) => {
    leaderboard.push({ id: doc.id, ...doc.data() });
  });

  console.log("🏆 Leaderboard:", leaderboard);
  return leaderboard;
}

export async function getTop3() {
  const leaderboard = await getLeaderboard();
  return leaderboard.slice(0, 3);
}
