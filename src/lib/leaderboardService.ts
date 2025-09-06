
import { getFirebaseServices } from "./firebase";
import { collection, query, orderBy, limit, getDocs } from "firebase/firestore";

export async function getLeaderboard() {
  const { db } = await getFirebaseServices();
  const q = query(
    collection(db, "users"),
    orderBy("coins", "desc"),
    limit(10)
  );
  const querySnapshot = await getDocs(q);
  return querySnapshot.docs.map((doc) => doc.data());
}

export async function getTop3() {
  const { db } = await getFirebaseServices();
  const q = query(
    collection(db, "users"),
    orderBy("coins", "desc"),
    limit(3)
  );
  const querySnapshot = await getDocs(q);
  return querySnapshot.docs.map((doc) => doc.data());
}
