import { useEffect,useState } from "react";
import API from "../services/api";
import { toast } from "react-toastify";

function ProductList({ refreshKey, refreshAll }) {

  const [products,setProducts] = useState([]);

  const fetchProducts = async () => {
    const res = await API.get("/products");
    setProducts(res.data);
  };

  const markToDelete = async (id) => {
    if (!window.confirm("Mark this product for deletion?")) return;

    try {
      await API.delete(`/products/${id}`);
      toast.success("Product deleted successfully");
      fetchProducts();
      if (refreshAll) refreshAll();
    } catch (err) {
      toast.error("Failed to delete product");
    }
  };

  useEffect(() => {
    fetchProducts();
  }, [refreshKey]);

  return (

    <div className="bg-white border border-gray-200 p-6 rounded-xl shadow-sm">
      <h2 className="text-lg font-medium mb-4 text-black">
        Products
      </h2>

      {products.map(p => (
        <div
          key={p.id}
          className="flex items-center justify-between py-3 border-b border-gray-100 hover:bg-gray-50 transition"
        >

          <div className="min-w-0">
            <p className="text-gray-900 font-semibold truncate">{p.name}</p>
            <p className="text-sm text-gray-500 truncate">{p.category}</p>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-sm font-medium text-yellow-500 whitespace-nowrap">
              ⭐ {p.averageRating.toFixed(1)}
            </span>

            <button
              onClick={() => markToDelete(p.id)}
              className="text-gray-500 bg-gray-100 hover:bg-gray-200 px-3 py-1 rounded-full border border-gray-200 text-xs"
            >
              Mark to delete
            </button>
          </div>

        </div>
      ))}

    </div>
  );
}

export default ProductList;