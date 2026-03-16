import { useEffect,useState } from "react";
import API from "../services/api";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer
} from "recharts";

function RatingChart({ refreshKey }) {

  const [data,setData] = useState([]);

  const fetchRatings = async()=>{
    const res = await API.get("/reviews/rating-analysis");
    setData(res.data);
  };

  useEffect(()=>{
    fetchRatings();
  },[refreshKey]);

  return (

    <div className="bg-white border border-gray-200 p-6 rounded-xl">

      <h2 className="text-lg font-medium mb-4 text-black">
        Rating Chart
      </h2>

      <ResponsiveContainer width="100%" height={280}>

        <BarChart data={data}>

          <XAxis dataKey="productName" stroke="#000"/>
          <YAxis stroke="#000"/>
          <Tooltip/>

          <Bar
            dataKey="averageRating"
            fill="#111827"
          />

        </BarChart>

      </ResponsiveContainer>

    </div>
  );
}

export default RatingChart;