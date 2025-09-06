// rewardService.js
import { getFirebaseServices } from "@/lib/firebase";
import { doc, getDoc, updateDoc, setDoc, serverTimestamp } from "firebase/firestore";

export async function claimDailyReward() {
  const { auth, db } = await getFirebaseServices();
  const user = auth.currentUser;
  if (!user) return;

  const userRef = doc(db, "users", user.uid);
  const userSnap = await getDoc(userRef);

  if (userSnap.exists()) {
    const data = userSnap.data();
    const lastClaimed = data.lastClaimed?.toDate();
    const today = new Date().toDateString();

    if (!lastClaimed || lastClaimed.toDateString() !== today) {
      await updateDoc(userRef, {
        coins: (data.coins || 0) + 1,
        lastClaimed: serverTimestamp()
      });
      console.log("✅ 1 Coin Claimed!");
    } else {
      console.log("⚠️ Already claimed today!");
    }
  } else {
    await setDoc(userRef, {
      name: user.displayName || "Anonymous",
      coins: 1,
      lastClaimed: serverTimestamp()
    });
    console.log("✅ First Coin Claimed!");
  }
}
