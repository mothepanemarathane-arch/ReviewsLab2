import React, { useEffect, useState } from "react";
import { db } from "../services/firebase";
import { collection, getDocs, query, orderBy } from "firebase/firestore";

function Profile() {
  const [reviews, setReviews] = useState([]);

  useEffect(() => {
    async function loadReviews() {
      try {
        const q = query(collection(db, "reviews"), orderBy("createdAt", "desc"));
        const snapshot = await getDocs(q);
        setReviews(snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() })));
      } catch (err) {
        console.error("Error loading reviews:", err);
      }
    }
    loadReviews();
  }, []);

  return (
    <div>
      <h2 className="mb-4">My Reviews</h2>
      {reviews.length === 0 ? (
        <p>No reviews yet.</p>
      ) : (
        <ul className="list-group">
          {reviews.map((r) => (
            <li key={r.id} className="list-group-item">
              <strong>Item ID:</strong> {r.itemId} <br />
              <strong>Rating:</strong> {r.rating} <br />
              <em>{r.review}</em>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default Profile;
