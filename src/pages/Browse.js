import React, { useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

function Browse() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);

  const searchItems = async (e) => {
    e.preventDefault();
    if (!query) return;

    try {
      const res = await axios.get(`https://www.omdbapi.com/?apikey=${process.env.REACT_APP_OMDB_API_KEY}&s=${query}`);
      setResults(res.data.Search || []);
    } catch (err) {
      console.error("Error fetching movies:", err);
    }
  };

  return (
    <div>
      <h2 className="text-center mb-4">Browse Movies</h2>
      <form className="d-flex mb-4" onSubmit={searchItems}>
        <input
          type="text"
          className="form-control me-2"
          placeholder="Search for a movie..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <button className="btn btn-primary">Search</button>
      </form>

      <div className="row">
        {results.map((item) => (
          <div className="col-md-3 mb-4" key={item.imdbID}>
            <div className="card h-100">
              <img
                src={item.Poster}
                alt={item.Title}
                className="card-img-top"
                style={{ height: "380px", objectFit: "cover" }}
              />
              <div className="card-body text-center">
                <h6 className="fw-bold">{item.Title}</h6>
                <Link to={`/item/${item.imdbID}`} className="btn btn-sm btn-outline-primary mt-2">
                  View Details
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}


export default Browse;
