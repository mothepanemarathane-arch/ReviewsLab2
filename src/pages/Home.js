import React from "react";
import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="text-center">
      <h1 className="mb-4">Welcome to ReviewsLab2</h1>
      <p className="lead">Browse and share reviews for your favorite movies or restaurants.</p>
      <Link to="/browse" className="btn btn-primary mt-3">
        Start Browsing
      </Link>
    </div>
  );
}

export default Home;
