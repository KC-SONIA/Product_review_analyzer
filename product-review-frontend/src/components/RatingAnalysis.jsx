import { useEffect,useState } from "react";
import API from "../services/api";

function RatingAnalysis({ refreshKey }) {

  const [ratings,setRatings] = useState([]);

  const fetchRatings = async()=>{
    const res = await API.get("/reviews/rating-analysis");
    setRatings(res.data);
  };

  useEffect(()=>{
    fetchRatings();
  },[refreshKey]);

  return(
    <div className="bg-white p-6 rounded shadow">

      <h2 className="text-xl font-semibold mb-4">
        Rating Analysis
      </h2>

      <table className="w-full border">

        <thead className="bg-gray-200">
          <tr>
            <th className="p-2">Product</th>
            <th className="p-2">Average</th>
            <th className="p-2">Reviews</th>
          </tr>
        </thead>

        <tbody>

          {ratings.map((r,index)=>(
            <tr key={index} className="text-center border-t">

              <td className="p-2">{r.productName}</td>
              <td className="p-2">{r.averageRating}</td>
              <td className="p-2">{r.totalReviews}</td>

            </tr>
          ))}

        </tbody>

      </table>

    </div>
  );
}

export default RatingAnalysis;