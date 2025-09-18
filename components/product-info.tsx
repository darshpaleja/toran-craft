"use client"

import { useState } from "react"
import { Star, ShoppingCart, Heart, Share2, Truck, RotateCcw, Shield, Minus, Plus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent } from "@/components/ui/card"
import { useCart } from "@/lib/cart-context"

interface Product {
  id: number
  name: string
  price: number
  originalPrice?: number
  rating: number
  reviews: number
  category: string
  material: string
  size: string
  weight: string
  colors: string[]
  inStock: boolean
  stockCount: number
  description: string
  features: string[]
  careInstructions: string[]
  shipping: {
    freeShipping: boolean
    estimatedDays: string
    returnPolicy: string
  }
}

interface ProductInfoProps {
  product: Product
}

export function ProductInfo({ product }: ProductInfoProps) {
  const [quantity, setQuantity] = useState(1)
  const [isFavorite, setIsFavorite] = useState(false)
  const { addToCart } = useCart()

  const discountPercentage = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0

  const increaseQuantity = () => {
    if (quantity < product.stockCount) {
      setQuantity(quantity + 1)
    }
  }

  const decreaseQuantity = () => {
    if (quantity > 1) {
      setQuantity(quantity - 1)
    }
  }

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addToCart({
        id: product.id,
        name: product.name,
        price: product.price,
        originalPrice: product.originalPrice,
        image: "/placeholder.svg?key=95ms4", // You would get this from product images
        maxStock: product.stockCount,
      })
    }
  }

  return (
    <div className="space-y-6">
      {/* Product Title and Rating */}
      <div className="space-y-4">
        <div className="flex items-start justify-between">
          <h1 className="font-playfair font-bold text-3xl text-foreground leading-tight">{product.name}</h1>
          <div className="flex space-x-2">
            <Button
              variant="outline"
              size="icon"
              onClick={() => setIsFavorite(!isFavorite)}
              className={isFavorite ? "text-red-500 border-red-500" : ""}
            >
              <Heart className={`w-5 h-5 ${isFavorite ? "fill-current" : ""}`} />
            </Button>
            <Button variant="outline" size="icon">
              <Share2 className="w-5 h-5" />
            </Button>
          </div>
        </div>

        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <div className="flex items-center">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`w-5 h-5 ${
                    i < Math.floor(product.rating) ? "text-yellow-400 fill-current" : "text-gray-300"
                  }`}
                />
              ))}
            </div>
            <span className="text-sm text-muted-foreground">
              {product.rating} ({product.reviews} reviews)
            </span>
          </div>
          <Badge variant="secondary">{product.category}</Badge>
        </div>
      </div>

      {/* Price */}
      <div className="space-y-2">
        <div className="flex items-center space-x-4">
          <span className="text-3xl font-bold text-primary">₹{product.price}</span>
          {product.originalPrice && (
            <>
              <span className="text-xl text-muted-foreground line-through">₹{product.originalPrice}</span>
              <Badge className="bg-primary text-primary-foreground">{discountPercentage}% OFF</Badge>
            </>
          )}
        </div>
        <p className="text-sm text-muted-foreground">Inclusive of all taxes</p>
      </div>

      {/* Stock Status */}
      <div className="flex items-center space-x-2">
        {product.inStock ? (
          <>
            <div className="w-3 h-3 bg-green-500 rounded-full"></div>
            <span className="text-sm text-green-600">In Stock ({product.stockCount} available)</span>
          </>
        ) : (
          <>
            <div className="w-3 h-3 bg-red-500 rounded-full"></div>
            <span className="text-sm text-red-600">Out of Stock</span>
          </>
        )}
      </div>

      <Separator />

      {/* Product Specifications */}
      <div className="grid grid-cols-2 gap-4 text-sm">
        <div>
          <span className="text-muted-foreground">Material:</span>
          <span className="ml-2 font-medium">{product.material}</span>
        </div>
        <div>
          <span className="text-muted-foreground">Size:</span>
          <span className="ml-2 font-medium">{product.size}</span>
        </div>
        <div>
          <span className="text-muted-foreground">Weight:</span>
          <span className="ml-2 font-medium">{product.weight}</span>
        </div>
        <div>
          <span className="text-muted-foreground">Colors:</span>
          <span className="ml-2 font-medium">{product.colors.join(", ")}</span>
        </div>
      </div>

      <Separator />

      {/* Quantity and Add to Cart */}
      <div className="space-y-4">
        <div className="flex items-center space-x-4">
          <span className="text-sm font-medium">Quantity:</span>
          <div className="flex items-center border border-border rounded-md">
            <Button
              variant="ghost"
              size="icon"
              onClick={decreaseQuantity}
              disabled={quantity <= 1}
              className="h-10 w-10"
            >
              <Minus className="w-4 h-4" />
            </Button>
            <span className="px-4 py-2 min-w-[3rem] text-center">{quantity}</span>
            <Button
              variant="ghost"
              size="icon"
              onClick={increaseQuantity}
              disabled={quantity >= product.stockCount}
              className="h-10 w-10"
            >
              <Plus className="w-4 h-4" />
            </Button>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-4">
          <Button size="lg" className="flex-1" disabled={!product.inStock} onClick={handleAddToCart}>
            <ShoppingCart className="w-5 h-5 mr-2" />
            Add to Cart
          </Button>
          <Button variant="outline" size="lg" className="flex-1 bg-transparent" disabled={!product.inStock}>
            Buy Now
          </Button>
        </div>
      </div>

      {/* Shipping Info */}
      <Card>
        <CardContent className="p-4">
          <div className="space-y-3">
            <div className="flex items-center space-x-3">
              <Truck className="w-5 h-5 text-primary" />
              <div>
                <p className="font-medium">{product.shipping.freeShipping ? "Free Shipping" : "Shipping Available"}</p>
                <p className="text-sm text-muted-foreground">Estimated delivery: {product.shipping.estimatedDays}</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <RotateCcw className="w-5 h-5 text-primary" />
              <div>
                <p className="font-medium">Easy Returns</p>
                <p className="text-sm text-muted-foreground">{product.shipping.returnPolicy}</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <Shield className="w-5 h-5 text-primary" />
              <div>
                <p className="font-medium">Secure Payment</p>
                <p className="text-sm text-muted-foreground">100% secure payment methods</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Product Details Tabs */}
      <Tabs defaultValue="description" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="description">Description</TabsTrigger>
          <TabsTrigger value="features">Features</TabsTrigger>
          <TabsTrigger value="care">Care Instructions</TabsTrigger>
        </TabsList>
        <TabsContent value="description" className="mt-4">
          <p className="text-muted-foreground leading-relaxed">{product.description}</p>
        </TabsContent>
        <TabsContent value="features" className="mt-4">
          <ul className="space-y-2">
            {product.features.map((feature, index) => (
              <li key={index} className="flex items-start space-x-2">
                <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                <span className="text-muted-foreground">{feature}</span>
              </li>
            ))}
          </ul>
        </TabsContent>
        <TabsContent value="care" className="mt-4">
          <ul className="space-y-2">
            {product.careInstructions.map((instruction, index) => (
              <li key={index} className="flex items-start space-x-2">
                <div className="w-2 h-2 bg-secondary rounded-full mt-2 flex-shrink-0"></div>
                <span className="text-muted-foreground">{instruction}</span>
              </li>
            ))}
          </ul>
        </TabsContent>
      </Tabs>
    </div>
  )
}
