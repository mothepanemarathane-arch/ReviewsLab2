import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";

function ItemDetails() {
  const { id } = useParams();
  const [item, setItem] = useState(null);

  useEffect(() => {
    async function fetchItem() {
      try {
        const res = await axios.get(`https://www.omdbapi.com/?apikey=${process.env.REACT_APP_OMDB_API_KEY}&i=${id}`);
        setItem(res.data);
      } catch (err) {
        console.error("Error loading item details:", err);
      }
    }
    fetchItem();
  }, [id]);

  if (!item) return <p>Loading...</p>;

  return (
    <div className="row">
      <div className="col-md-4">
        <img src={item.Poster} alt={item.Title} className="img-fluid rounded" />
      </div>
      <div className="col-md-8">
        <h2>{item.Title}</h2>
        <p>{item.Plot}</p>
        <p><strong>Released:</strong> {item.Released}</p>
        <p><strong>Genre:</strong> {item.Genre}</p>
        <Link to={`/review/${id}`} className="btn btn-primary mt-3">
          Add Review
        </Link>
      </div>
    </div>
  );
}

export default ItemDetails;
