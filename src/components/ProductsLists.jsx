import { use } from "react";
import ProductCard from "./Card";

const ProductsLists = ({ productPromise }) => {
  const products = use(productPromise);
  console.log(products);
  return (
    <div className="p-4">
      <h2>Total products: {products.length}</h2>

      <div className="grid grid-cols-3 gap-4 my-12">
        {products.map((product) => (
          <ProductCard key={product.id} product={product}></ProductCard>
        ))}
      </div>
    </div>
  );
};

export default ProductsLists;
