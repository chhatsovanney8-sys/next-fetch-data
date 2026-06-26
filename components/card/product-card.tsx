import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardAction,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { ProductResponse } from "@/lib/types/product"

export function ProductCard({
    id,
    title,
    slug,
    description,
    category,
    images
}:ProductResponse) {
  return (
    <Card className="relative mx-auto w-full max-w-sm pt-0">
      <div className="absolute inset-0 z-30 aspect-video bg-black/35" />
      <img
        src={images}
        alt={title}
        className="relative z-20 aspect-video w-full object-cover brightness-100 "
      />
      <CardHeader>
        <CardAction>
          <Badge variant="secondary">{category.name}</Badge>
        </CardAction>
        <CardTitle className="line-clamp-1">{title}</CardTitle>
        <CardDescription className="line-clamp-1">
         {description}
        </CardDescription>
      </CardHeader>
      <CardFooter>
        <Button className="w-full">View Event</Button>
      </CardFooter>
    </Card>
  )
}
