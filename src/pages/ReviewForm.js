// import React, { useState } from "react";
// import { useParams } from "react-router-dom";
// import { db } from "../services/firebase";
// import { collection, addDoc, serverTimestamp } from "firebase/firestore";

// function ReviewForm() {
//   const { id } = useParams();
//   const [review, setReview] = useState("");
//   const [rating, setRating] = useState(5);
//   const [message, setMessage] = useState("");

//   const submitReview = async (e) => {
//     e.preventDefault();
//     try {
//       await addDoc(collection(db, "reviews"), {
//         itemId: id,
//         rating: Number(rating),
//         review,
//         createdAt: serverTimestamp(),
//       });
//       setMessage("✅ Review submitted successfully!");
//       setReview("");
//     } catch (err) {
//       console.error("Error submitting review:", err);
//       setMessage("❌ Failed to submit review.");
//     }
//   };

//   return (
//     <div className="col-md-8 mx-auto">
//       <h2 className="mb-4">Add Review</h2>
//       <form onSubmit={submitReview}>
//         <div className="mb-3">
//           <label>Rating (1–5)</label>
//           <select
//             className="form-select"
//             value={rating}
//             onChange={(e) => setRating(e.target.value)}
//           >
//             {[1, 2, 3, 4, 5].map((n) => (
//               <option key={n}>{n}</option>
//             ))}
//           </select>
//         </div>
//         <div className="mb-3">
//           <label>Your Review</label>
//           <textarea
//             className="form-control"
//             rows="4"
//             value={review}
//             onChange={(e) => setReview(e.target.value)}
//             required
//           ></textarea>
//         </div>
//         <button className="btn btn-primary">Submit</button>
//       </form>
//       {message && <p className="mt-3">{message}</p>}
//     </div>
//   );
// }

// export default ReviewForm;



import React, { useState } from "react";
import { useParams } from "react-router-dom";
import { db, serverTimestamp } from "../services/firebase";
import { collection, addDoc } from "firebase/firestore";

function ReviewForm() {
  const { id } = useParams();
  const [review, setReview] = useState("");
  const [rating, setRating] = useState(5);
  const [message, setMessage] = useState("");

  const submitReview = async (e) => {
    e.preventDefault(); // ✅ prevent page reload
    setMessage("Submitting review...");

    try {
      await addDoc(collection(db, "reviews"), {
        itemId: id,
        rating: Number(rating),
        review,
        createdAt: serverTimestamp(),
      });

      setMessage("✅ Review submitted successfully!");
      setReview(""); // clear input
      setRating(5);
    } catch (error) {
      console.error("Error adding review:", error);
      setMessage("❌ Failed to submit review. Check console for details.");
    }
  };

  return (
    <div className="col-md-8 mx-auto">
      <h2 className="mb-4">Add Review</h2>

      <form onSubmit={submitReview}>
        <div className="mb-3">
          <label>Rating (1–5)</label>
          <select
            className="form-select"
            value={rating}
            onChange={(e) => setRating(e.target.value)}
          >
            {[1, 2, 3, 4, 5].map((num) => (
              <option key={num}>{num}</option>
            ))}
          </select>
        </div>

        <div className="mb-3">
          <label>Your Review</label>
          <textarea
            className="form-control"
            rows="4"
            value={review}
            onChange={(e) => setReview(e.target.value)}
            required
          ></textarea>
        </div>

        <button type="submit" className="btn btn-primary w-100">
          Submit Review
        </button>
      </form>

      {message && <p className="mt-3 text-center">{message}</p>}
    </div>
  );
}

export default ReviewForm;
