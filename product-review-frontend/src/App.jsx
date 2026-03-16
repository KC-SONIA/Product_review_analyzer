import { useState } from "react";

import AddProduct from "./components/AddProduct";
import AddReview from "./components/AddReview";
import ProductList from "./components/ProductList";
import RatingAnalysis from "./components/RatingAnalysis";
import TopRatedProducts from "./components/TopRatedProducts";
import RatingChart from "./components/RatingChart";

import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function App() {

  const [refreshKey, setRefreshKey] = useState(0);

  const refreshAll = () => {
    setRefreshKey(prev => prev + 1);
  };

  return (
    <div className="min-h-screen bg-gray-100 p-10">

      <h1 className="text-3xl text-center mb-10">
        Product Review Analyzer
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">

        <AddProduct refreshAll={refreshAll}/>
        <AddReview refreshKey={refreshKey} refreshAll={refreshAll}/>

      </div>

      <ProductList refreshKey={refreshKey} refreshAll={refreshAll} />

      <div className="mt-8">
        <RatingAnalysis refreshKey={refreshKey}/>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">

        <TopRatedProducts refreshKey={refreshKey}/>
        <RatingChart refreshKey={refreshKey}/>

      </div>

      <ToastContainer position="top-right"/>

    </div>
  );
}

export default App;