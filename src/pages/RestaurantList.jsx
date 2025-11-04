import { useEffect, useState } from "react";
import { fetchRestaurants } from "../api/apiService";
import { useNavigate } from "react-router-dom";

export default function RestaurantList() {
  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetchRestaurants().then((res) => {
      setRestaurants(res.data);
      setLoading(false);
    });
  }, []);

  if (loading)
    return (
      <div className="flex justify-center items-center min-h-screen bg-slate-100">
        <div className="text-indigo-600 text-lg font-semibold animate-pulse">Loading restaurants...</div>
      </div>
    );

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-100 via-indigo-50 to-blue-100 p-6">
      <h2 className="text-4xl font-bold text-center text-indigo-700 mb-8">
        🍴 Nearby Restaurants
      </h2>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {restaurants.map((res) => (
          <div
            key={res.id}
            onClick={() => navigate(`/detail/${res.id}`)}
            className="cursor-pointer bg-white rounded-2xl shadow-lg hover:shadow-2xl transform hover:-translate-y-1 transition-all duration-300 overflow-hidden"
          >
            <img
              src={res.imageURL}
              alt={res.name}
              className="w-full h-52 object-cover"
            />
            <div className="p-5">
              <h3 className="text-xl font-semibold text-gray-800">{res.name}</h3>
              <p className="text-gray-500 text-sm mt-1">{res.address}</p>
              <div className="flex items-center justify-between mt-3">
                <span className="text-yellow-500 font-bold">⭐ {res.rating}</span>
                <button className="bg-indigo-600 text-white px-3 py-1 rounded-lg text-sm hover:bg-indigo-700 transition">
                  View →
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
