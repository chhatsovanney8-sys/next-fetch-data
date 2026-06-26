"use client"

import { ProductResponse } from "@/lib/types/product"
import { use } from "react"
import { ProductCard } from "../card/product-card"

export default function ProductClient({fetchProduct}:{fetchProduct : Promise<ProductResponse[]>}){
    const product = use(fetchProduct)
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