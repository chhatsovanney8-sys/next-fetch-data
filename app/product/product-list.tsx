
import { ProductCard } from "@/components/card/product-card";
import { ProductResponse } from "@/lib/types/product";

const BASE_URL = process.env.NEXT_PUBLIC_API;

export default async function ProductList(){
    const response = await fetch(`${BASE_URL}/api/v1/products`)
    const product: ProductResponse[] = await response.json()
    console.log("Product :",product)

    return(
        <main className="container mx-auto">
            <section className="grid grid-cols-1 max-sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-5 ">
                {product.map((products, index)=>(
                    <ProductCard
                    id={products.id}
                    key={index}
                    title={products.title}
                    description={products.description}
                    images={products.images}
                    slug={products.slug}
                    category={products.category}
                    />
                ))}
            </section>
        </main>
    )
}