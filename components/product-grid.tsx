"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Star, ShoppingCart, Heart, Eye } from "lucide-react"
import Link from "next/link"
import { useCart } from "@/lib/cart-context"

interface Product {
  id: number
  name: string
  price: number
  originalPrice?: number
  image: string
  hoverImage: string
  rating: number
  reviews: number
  category: string
  material: string
  colors: string[]
  isNew?: boolean
  isBestseller?: boolean
}

const products: Product[] = [
  {
    id: 1,
    name: "Marigold Festival Toran",
    price: 299,
    originalPrice: 399,
    image: "/placeholder.svg?key=95ms4",
    hoverImage: "/placeholder.svg?key=95ms5",
    rating: 4.8,
    reviews: 124,
    category: "festival",
    material: "marigold",
    colors: ["orange", "yellow"],
    isBestseller: true,
  },
  {
    id: 2,
    name: "Royal Mango Leaf Toran",
    price: 449,
    originalPrice: 599,
    image: "/placeholder.svg?key=0jtih",
    hoverImage: "/placeholder.svg?key=0jtii",
    rating: 4.9,
    reviews: 89,
    category: "wedding",
    material: "mango-leaves",
    colors: ["green"],
    isNew: true,
  },
  {
    id: 3,
    name: "Peacock Feather Toran",
    price: 599,
    originalPrice: 799,
    image: "/placeholder.svg?key=yr0x0",
    hoverImage: "/placeholder.svg?key=yr0x1",
    rating: 4.7,
    reviews: 156,
    category: "religious",
    material: "fabric",
    colors: ["green", "blue"],
  },
  {
    id: 4,
    name: "Rose Petal Toran",
    price: 349,
    originalPrice: 449,
    image: "/placeholder.svg?key=frmui",
    hoverImage: "/placeholder.svg?key=frmuj",
    rating: 4.6,
    reviews: 92,
    category: "daily",
    material: "roses",
    colors: ["pink", "red"],
  },
  {
    id: 5,
    name: "Golden Beads Toran",
    price: 799,
    image: "/placeholder.svg?key=abc12",
    hoverImage: "/placeholder.svg?key=abc13",
    rating: 4.9,
    reviews: 67,
    category: "wedding",
    material: "beads",
    colors: ["yellow", "orange"],
    isBestseller: true,
  },
  {
    id: 6,
    name: "Traditional Fabric Toran",
    price: 199,
    originalPrice: 299,
    image: "/placeholder.svg?key=def45",
    hoverImage: "/placeholder.svg?key=def46",
    rating: 4.5,
    reviews: 203,
    category: "daily",
    material: "fabric",
    colors: ["red", "orange"],
  },
]

interface ProductGridProps {
  viewMode: "grid" | "list"
  sortBy: string
}

export function ProductGrid({ viewMode, sortBy }: ProductGridProps) {
  const [hoveredProduct, setHoveredProduct] = useState<number | null>(null)
  const [favorites, setFavorites] = useState<number[]>([])
  const { addToCart } = useCart()

  const toggleFavorite = (productId: number) => {
    setFavorites((prev) => (prev.includes(productId) ? prev.filter((id) => id !== productId) : [...prev, productId]))
  }

  const handleAddToCart = (product: Product) => {
    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      originalPrice: product.originalPrice,
      image: product.image,
      maxStock: 10, // Default stock count
    })
  }

  const sortedProducts = [...products].sort((a, b) => {
    switch (sortBy) {
      case "price-low":
        return a.price - b.price
      case "price-high":
        return b.price - a.price
      case "rating":
        return b.rating - a.rating
      case "newest":
        return (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0)
      default:
        return (b.isBestseller ? 1 : 0) - (a.isBestseller ? 1 : 0)
    }
  })

  if (viewMode === "list") {
    return (
      <div className="space-y-4">
        {sortedProducts.map((product) => (
          <Card key={product.id} className="overflow-hidden hover:shadow-lg transition-all duration-300">
            <CardContent className="p-0">
              <div className="flex flex-col md:flex-row">
                <div className="relative md:w-64 h-64 md:h-48">
                  <img
                    src={hoveredProduct === product.id ? product.hoverImage : product.image}
                    alt={product.name}
                    className="w-full h-full object-cover transition-all duration-300"
                    onMouseEnter={() => setHoveredProduct(product.id)}
                    onMouseLeave={() => setHoveredProduct(null)}
                  />
                  {product.originalPrice && product.originalPrice > product.price && (
                    <Badge className="absolute top-3 left-3 bg-primary text-primary-foreground">
                      {Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}% OFF
                    </Badge>
                  )}
                  {product.isNew && (
                    <Badge className="absolute top-3 right-3 bg-secondary text-secondary-foreground">New</Badge>
                  )}
                  {product.isBestseller && (
                    <Badge className="absolute top-10 right-3 bg-accent text-accent-foreground">Bestseller</Badge>
                  )}
                </div>

                <div className="flex-1 p-6 flex flex-col justify-between">
                  <div className="space-y-3">
                    <Link href={`/product/${product.id}`}>
                      <h3 className="font-semibold text-lg hover:text-primary transition-colors cursor-pointer">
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
                      <span className="text-sm text-muted-foreground">
                        {product.rating} ({product.reviews} reviews)
                      </span>
                    </div>

                    <div className="flex items-center space-x-4">
                      <div className="flex items-center space-x-2">
                        <span className="text-2xl font-bold text-primary">₹{product.price}</span>
                        {product.originalPrice && product.originalPrice > product.price && (
                          <span className="text-lg text-muted-foreground line-through">₹{product.originalPrice}</span>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between mt-4">
                    <div className="flex space-x-2">
                      <Button size="sm" onClick={() => handleAddToCart(product)}>
                        <ShoppingCart className="w-4 h-4 mr-2" />
                        Add to Cart
                      </Button>
                      <Button variant="outline" size="sm">
                        <Eye className="w-4 h-4 mr-2" />
                        Quick View
                      </Button>
                    </div>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => toggleFavorite(product.id)}
                      className={favorites.includes(product.id) ? "text-red-500" : ""}
                    >
                      <Heart className={`w-5 h-5 ${favorites.includes(product.id) ? "fill-current" : ""}`} />
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {sortedProducts.map((product) => (
        <Card
          key={product.id}
          className="group cursor-pointer hover:shadow-lg transition-all duration-300 border-border bg-card overflow-hidden"
        >
          <CardContent className="p-0">
            <div className="relative overflow-hidden">
              <img
                src={hoveredProduct === product.id ? product.hoverImage : product.image}
                alt={product.name}
                className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                onMouseEnter={() => setHoveredProduct(product.id)}
                onMouseLeave={() => setHoveredProduct(null)}
              />

              {/* Badges */}
              <div className="absolute top-3 left-3 flex flex-col gap-2">
                {product.originalPrice && product.originalPrice > product.price && (
                  <Badge className="bg-primary text-primary-foreground">
                    {Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}% OFF
                  </Badge>
                )}
                {product.isNew && <Badge className="bg-secondary text-secondary-foreground">New</Badge>}
                {product.isBestseller && <Badge className="bg-accent text-accent-foreground">Bestseller</Badge>}
              </div>

              {/* Hover Actions */}
              <div className="absolute top-3 right-3 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <Button variant="secondary" size="icon" className="w-8 h-8" onClick={() => toggleFavorite(product.id)}>
                  <Heart className={`w-4 h-4 ${favorites.includes(product.id) ? "fill-current text-red-500" : ""}`} />
                </Button>
                <Button variant="secondary" size="icon" className="w-8 h-8">
                  <Eye className="w-4 h-4" />
                </Button>
              </div>

              {/* Quick Add to Cart */}
              <div className="absolute bottom-3 left-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <Button className="w-full" size="sm" onClick={() => handleAddToCart(product)}>
                  <ShoppingCart className="w-4 h-4 mr-2" />
                  Add to Cart
                </Button>
              </div>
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
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
