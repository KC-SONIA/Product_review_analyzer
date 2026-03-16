import { useEffect,useState } from "react";
import API from "../services/api";

function TopRatedProducts({ refreshKey }) {

  const [products,setProducts] = useState([]);

  const fetchTopRated = async()=>{
    const res = await API.get("/products/top-rated");
    setProducts(res.data);
  };

  useEffect(()=>{
    fetchTopRated();
  },[refreshKey]);

  return (

    <div className="bg-white border border-gray-200 p-6 rounded-xl">

      <h2 className="text-lg font-medium mb-4 text-black">
        Top Rated Products
      </h2>

      {products.map(p=>(
        <div
          key={p.id}
          className="flex justify-between py-3 border-b border-gray-100"
        >

          <span>{p.name}</span>

          <span className="text-yellow-400">
            ⭐ {p.averageRating}
          </span>

        </div>
      ))}

    </div>
  );
}

export default TopRatedProducts;