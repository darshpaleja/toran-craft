import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Star, ShoppingCart } from "lucide-react"
import Link from "next/link"

interface RelatedProductsProps {
  currentProductId: number
  category: string
}

const relatedProducts = [
  {
    id: 3,
    name: "Peacock Feather Toran",
    price: 599,
    originalPrice: 799,
    image: "/placeholder.svg?key=yr0x0",
    rating: 4.7,
    reviews: 156,
  },
  {
    id: 4,
    name: "Rose Petal Toran",
    price: 349,
    originalPrice: 449,
    image: "/placeholder.svg?key=frmui",
    rating: 4.6,
    reviews: 92,
  },
  {
    id: 5,
    name: "Golden Beads Toran",
    price: 799,
    image: "/placeholder.svg?key=abc12",
    rating: 4.9,
    reviews: 67,
  },
  {
    id: 6,
    name: "Traditional Fabric Toran",
    price: 199,
    originalPrice: 299,
    image: "/placeholder.svg?key=def45",
    rating: 4.5,
    reviews: 203,
  },
]

export function RelatedProducts({ currentProductId, category }: RelatedProductsProps) {
  const filteredProducts = relatedProducts.filter((product) => product.id !== currentProductId)

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h2 className="font-playfair font-bold text-2xl text-foreground mb-4">You Might Also Like</h2>
        <p className="text-muted-foreground">Discover more beautiful torans from our collection</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {filteredProducts.map((product) => (
          <Card key={product.id} className="group cursor-pointer hover:shadow-lg transition-all duration-300">
            <CardContent className="p-0">
              <div className="relative overflow-hidden rounded-t-lg">
                <Link href={`/product/${product.id}`}>
                  <img
                    src={product.image || "/placeholder.svg"}
                    alt={product.name}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </Link>
                {product.originalPrice && product.originalPrice > product.price && (
                  <div className="absolute top-3 left-3 bg-primary text-primary-foreground px-2 py-1 rounded-md text-sm font-medium">
                    {Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}% OFF
                  </div>
                )}
              </div>

              <div className="p-4 space-y-3">
                <Link href={`/product/${product.id}`}>
                  <h3 className="font-medium text-card-foreground group-hover:text-primary transition-colors">
                    {product.name}
                  </h3>
                </Link>

                <div className="flex items-center space-x-2">
                  <div className="flex items-center">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-4 h-4 ${
                          i < Math.floor(product.rating) ? "text-yellow-400 fill-current" : "text-gray-300"
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-sm text-muted-foreground">({product.reviews})</span>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <span className="text-lg font-bold text-primary">₹{product.price}</span>
                    {product.originalPrice && product.originalPrice > product.price && (
                      <span className="text-sm text-muted-foreground line-through">₹{product.originalPrice}</span>
                    )}
                  </div>
                </div>

                <Button className="w-full" size="sm">
                  <ShoppingCart className="w-4 h-4 mr-2" />
                  Add to Cart
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
