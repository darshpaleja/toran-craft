"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Star, ShoppingCart } from "lucide-react"
import { useCart } from "@/lib/cart-context"

const featuredProducts = [
  {
    id: 1,
    name: "Marigold Festival Toran",
    price: 299,
    originalPrice: 399,
    image: "/placeholder-9unwu.png",
    maxStock: 10,
    rating: 4.8,
    reviews: 124,
  },
  {
    id: 2,
    name: "Royal Mango Leaf Toran",
    price: 449,
    originalPrice: 599,
    image: "/placeholder-snw8q.png",
    maxStock: 10,
    rating: 4.9,
    reviews: 89,
  },
  {
    id: 3,
    name: "Peacock Feather Toran",
    price: 599,
    originalPrice: 799,
    image: "/placeholder-n0eyg.png",
    maxStock: 10,
    rating: 4.7,
    reviews: 156,
  },
  {
    id: 4,
    name: "Rose Petal Toran",
    price: 349,
    originalPrice: 449,
    image: "/placeholder-do9ln.png",
    maxStock: 10,
    rating: 4.6,
    reviews: 92,
  },
]

export function FeaturedProducts() {
  const { addToCart } = useCart()
  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="font-playfair font-bold text-3xl md:text-4xl text-foreground mb-4">Featured Collections</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Discover our most loved handcrafted torans, each piece telling a story of tradition and artistry.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredProducts.map((product) => (
            <Card
              key={product.id}
              className="group cursor-pointer hover:shadow-lg transition-all duration-300 border-border bg-card"
            >
              <CardContent className="p-0">
                <div className="relative overflow-hidden rounded-t-lg">
                  <img
                    src={product.image || "/placeholder.svg"}
                    // src="https://i.ytimg.com/vi/NRy4PGwryWA/maxresdefault.jpg"
                    alt={product.name}
                    className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  {product.originalPrice > product.price && (
                    <div className="absolute top-3 left-3 bg-primary text-primary-foreground px-2 py-1 rounded-md text-sm font-medium">
                      {Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}% OFF
                    </div>
                  )}
                </div>

                <div className="p-4 space-y-3">
                  <h3 className="font-medium text-card-foreground group-hover:text-primary transition-colors">
                    {product.name}
                  </h3>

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
                      {product.originalPrice > product.price && (
                        <span className="text-sm text-muted-foreground line-through">₹{product.originalPrice}</span>
                      )}
                    </div>
                  </div>

                  <Button
                    className="w-full"
                    size="sm"
                    onClick={() =>
                      addToCart({
                        id: product.id,
                        name: product.name,
                        price: product.price,
                        originalPrice: product.originalPrice,
                        image: product.image,
                        maxStock: product.maxStock,
                      })
                    }
                  >
                    <ShoppingCart className="w-4 h-4 mr-2" />
                    Add to Cart
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button variant="outline" size="lg">
            View All Products
          </Button>
        </div>
      </div>
    </section>
  )
}
