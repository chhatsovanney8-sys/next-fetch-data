import ProductClient from "@/components/product-client/product-client";
import { fetchAllProduct } from "@/lib/data/product";

export default function ProductPage(){
    return(
        <main>
            <ProductClient fetchProduct={fetchAllProduct()}/>
        </main>
    )
}