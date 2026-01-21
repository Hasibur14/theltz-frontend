import ProductsClient from "@/components/products/ProductsClient";
import { apiClient } from "@/utils/apiClient";

const ProductsPage = async () => {
  const productsData = await apiClient("/api/product");

  const sortedProducts = [...productsData].sort((a, b) => {
    const priorityA = a.priority || 0;
    const priorityB = b.priority || 0;
    return priorityB - priorityA; // Descending order
  });

  return (
    <div>
      <ProductsClient productsData={sortedProducts} />
    </div>
  );
};

export default ProductsPage;
