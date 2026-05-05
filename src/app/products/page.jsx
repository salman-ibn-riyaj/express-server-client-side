import { Suspense } from "react";
import {Spinner} from "@heroui/react";
import ProductsLists from "@/components/ProductsLists";
const getProducts = async() => {
    const res = await fetch('http://localhost:5001/products');

    return res.json();
}

const ProductsPage = () => {

    const productPromise = getProducts();


    return (
        <div>
            <Suspense fallback={<Spinner color="warning" />}>
                <ProductsLists productPromise={productPromise}></ProductsLists>
            </Suspense>
        </div>
    );
};

export default ProductsPage;