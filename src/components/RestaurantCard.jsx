import { useNavigate } from "react-router-dom";

const RestaurantCard = ({ restaurant }) => {
  const navigate = useNavigate();

  return (
    <div
      onClick={() => navigate(`/detail/${restaurant.id}`)}
      className="bg-white shadow-md rounded-xl overflow-hidden hover:scale-105 transition cursor-pointer"
    >
      <img src={restaurant.imageURL} alt={restaurant.name} className="h-48 w-full object-cover" />
      <div className="p-4">
        <h3 className="font-semibold text-lg">{restaurant.name}</h3>
        <p className="text-sm text-gray-500">{restaurant.address}</p>
        <p className="mt-2 text-yellow-500 font-bold">⭐ {restaurant.rating}</p>
      </div>
    </div>
  );
};

export default RestaurantCard;
