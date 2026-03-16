import { useState } from "react";
import API from "../services/api";
import { toast } from "react-toastify";

function AddProduct({ refreshAll }) {

  const [name,setName] = useState("");
  const [category,setCategory] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validation
    if(!name.trim() || !category.trim()){
      toast.error("Please enter product name and category");
      return;
    }

    try{

      await API.post("/products",{
        name,
        category
      });

      toast.success("Product added");

      setName("");
      setCategory("");

      refreshAll();

    }catch(err){
      toast.error("Failed to add product");
    }

  };

  return (

    <div className="bg-white border p-6 rounded-xl">

      <h2 className="mb-4">Add Product</h2>

      <form onSubmit={handleSubmit} className="space-y-3">

        <input
          className="w-full border p-2 rounded"
          placeholder="Product name"
          value={name}
          onChange={(e)=>setName(e.target.value)}
          required
        />

        <input
          className="w-full border p-2 rounded"
          placeholder="Category"
          value={category}
          onChange={(e)=>setCategory(e.target.value)}
          required
        />

        <button
          type="submit"
          className="bg-black text-white w-full py-2 rounded"
        >
          Add Product
        </button>

      </form>

    </div>
  );
}

export default AddProduct;