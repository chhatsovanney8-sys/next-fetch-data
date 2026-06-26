import { Suspense } from "react";
import ProductPage from "../products/page";
import { SkeletonCard } from "@/components/ui/skeletons";

export default function Loading() {
  return (
    <Suspense fallback ={<SkeletonCard/>}>
        <ProductPage/>
    </Suspense>
  )
}