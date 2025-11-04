import { useEffect, useRef, useState } from "react";
import { useParams } from "react-router-dom";
import { mockRestaurants } from "../api/mockData";

const RestaurantDetail = () => {
  const { id } = useParams();
  const restaurant = mockRestaurants.find((r) => r.id === id);
  const canvasRef = useRef(null);
  const [logoPos, setLogoPos] = useState({ x: 150, y: 150 });
  const [dragging, setDragging] = useState(false);

  useEffect(() => {
    drawImages();
  }, [logoPos]);

  const drawImages = () => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const restaurantImg = new Image();
    const logoImg = new Image();

    restaurantImg.crossOrigin = "Anonymous";
    restaurantImg.src = restaurant.imageURL;
    logoImg.src = "/fastor-logo.png";

    restaurantImg.onload = () => {
      canvas.width = 400;
      canvas.height = 300;
      ctx.drawImage(restaurantImg, 0, 0, 400, 300);
      logoImg.onload = () => {
        ctx.drawImage(logoImg, logoPos.x, logoPos.y, 80, 80);
      };
    };
  };

  const handleMouseMove = (e) => {
    if (dragging) {
      const rect = canvasRef.current.getBoundingClientRect();
      setLogoPos({ x: e.clientX - rect.left - 40, y: e.clientY - rect.top - 40 });
    }
  };

  const handleShare = async () => {
    const canvas = canvasRef.current;
    const blob = await new Promise((res) => canvas.toBlob(res, "image/png"));
    const file = new File([blob], "restaurant.png", { type: "image/png" });

    if (navigator.share) {
      await navigator.share({
        files: [file],
        title: restaurant.name,
        text: "Check out this restaurant!",
      });
    } else {
      alert("Web Share API not supported!");
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50 p-6">
      <h1 className="text-2xl font-bold mb-4 text-indigo-600">{restaurant.name}</h1>
      <canvas
        ref={canvasRef}
        onMouseDown={() => setDragging(true)}
        onMouseUp={() => setDragging(false)}
        onMouseMove={handleMouseMove}
        className="border-2 border-indigo-200 rounded-lg"
      ></canvas>

      <button
        onClick={handleShare}
        className="bg-indigo-600 text-white mt-6 px-6 py-2 rounded-xl hover:bg-indigo-700"
      >
        Share Image
      </button>
    </div>
  );
};

export default RestaurantDetail;
