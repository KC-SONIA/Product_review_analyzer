import { useEffect,useState } from "react";
import API from "../services/api";
import { toast } from "react-toastify";

function AddReview({ refreshKey, refreshAll }) {

  const [products,setProducts] = useState([]);
  const [productId,setProductId] = useState("");

  const [userName,setUserName] = useState("");
  const [rating,setRating] = useState("");
  const [comment,setComment] = useState("");

  const fetchProducts = async ()=>{
    const res = await API.get("/products");
    setProducts(res.data);
  };

  useEffect(()=>{
    fetchProducts();
  },[refreshKey]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!productId) {
      toast.error("Please select a product");
      return;
    }

    if (!userName.trim()) {
      toast.error("Please enter a user name");
      return;
    }

    const parsedRating = Number(rating);
    if (!Number.isInteger(parsedRating) || parsedRating < 1 || parsedRating > 5) {
      toast.error("Rating should be between 1 and 5");
      return;
    }

    try {
      await API.post(`/reviews/${productId}`, {
        userName: userName.trim(),
        rating: parsedRating,
        comment: comment.trim(),
      });

      toast.success("Review added");

      setUserName("");
      setRating("");
      setComment("");
      setProductId("");

      refreshAll();
    } catch (err) {
      const message = err?.response?.data;

      if (message) {
        if (typeof message === "string") {
          toast.error(message);
        } else if (message.error) {
          toast.error(message.error);
        } else if (typeof message === "object") {
          const first = Object.values(message)[0];
          toast.error(first || "Failed to add review");
        } else {
          toast.error("Failed to add review");
        }
      } else {
        toast.error("Failed to add review");
      }
    }
  };

  return (

    <div className="bg-white border p-6 rounded-xl">

      <h2 className="mb-4">Add Review</h2>

      <form className="space-y-3" onSubmit={handleSubmit}>

        <select
          className="w-full border p-2 rounded"
          value={productId}
          onChange={(e)=>setProductId(e.target.value)}
        >

          <option value="">Select Product</option>

          {products.map(p=>(
            <option key={p.id} value={p.id}>
              {p.name}
            </option>
          ))}

        </select>

        <input
          className="w-full border p-2 rounded"
          placeholder="User name"
          value={userName}
          onChange={(e)=>setUserName(e.target.value)}
        />

        <input
          className="w-full border p-2 rounded"
          type="number"
          placeholder="Rating"
          value={rating}
          onChange={(e)=>setRating(e.target.value)}
        />

        <textarea
          className="w-full border p-2 rounded"
          placeholder="Comment"
          value={comment}
          onChange={(e)=>setComment(e.target.value)}
        />

        <button className="bg-black text-white w-full py-2 rounded">
          Add Review
        </button>

      </form>

    </div>
  );
}

export default AddReview;