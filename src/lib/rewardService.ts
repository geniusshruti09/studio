
import { getFirebaseServices } from "./firebase";
import { doc, getDoc, updateDoc, serverTimestamp, increment } from "firebase/firestore";

export async function claimDailyReward() {
  const { auth, db } = await getFirebaseServices();
  const user = auth.currentUser;

  if (!user) {
    alert("You must be logged in to claim a reward.");
    return;
  }

  const userRef = doc(db, "users", user.uid);
  const userDoc = await getDoc(userRef);

  if (!userDoc.exists()) {
    alert("User data not found.");
    return;
  }

  const userData = userDoc.data();
  const lastClaimed = userData.lastClaimed?.toDate();
  const now = new Date();

  if (lastClaimed && lastClaimed.toDateString() === now.toDateString()) {
    alert("You have already claimed your daily reward.");
    return;
  }

  // Check for streak
  const yesterday = new Date(now);
  yesterday.setDate(now.getDate() - 1);
  const isStreak = lastClaimed && lastClaimed.toDateString() === yesterday.toDateString();
  const newStreak = isStreak ? (userData.streak || 0) + 1 : 1;

  await updateDoc(userRef, {
    coins: increment(1),
    lastClaimed: serverTimestamp(),
    streak: newStreak
  });

  alert(`You have claimed your daily coin! Your new streak is ${newStreak} day(s).`);
}
