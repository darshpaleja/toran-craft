"use client"
import { useParams } from "next/navigation"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { ProductImageGallery } from "@/components/product-image-gallery"
import { ProductInfo } from "@/components/product-info"
import { ProductReviews } from "@/components/product-reviews"
import { RelatedProducts } from "@/components/related-products"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"

// Mock product data - in a real app, this would come from an API
const getProductById = (id: string) => {
  const products = {
    "1": {
      id: 1,
      name: "Marigold Festival Toran",
      price: 299,
      originalPrice: 399,
      images: [
        "/placeholder.svg?key=95ms4",
        "/placeholder.svg?key=95ms5",
        "/placeholder.svg?key=95ms6",
        "/placeholder.svg?key=95ms7",
      ],
      rating: 4.8,
      reviews: 124,
      category: "Festival Torans",
      material: "Fresh Marigold Flowers",
      size: "36 inches (3 feet)",
      weight: "200g",
      colors: ["Orange", "Yellow"],
      inStock: true,
      stockCount: 15,
      description:
        "Brighten your doorway with this beautiful handcrafted marigold toran, perfect for festivals and celebrations. Made with fresh marigold flowers and traditional techniques passed down through generations.",
      features: [
        "100% handmade by skilled artisans",
        "Made with fresh marigold flowers",
        "Traditional Indian craftsmanship",
        "Perfect for Diwali, Dussehra, and other festivals",
        "Eco-friendly and biodegradable",
        "Comes with hanging strings included",
      ],
      careInstructions: [
        "Keep in a cool, dry place",
        "Avoid direct sunlight for longevity",
        "Gently dust with a soft brush",
        "Do not wash with water",
        "Handle with care to maintain shape",
      ],
      shipping: {
        freeShipping: true,
        estimatedDays: "3-5 business days",
        returnPolicy: "7-day return policy",
      },
    },
    "2": {
      id: 2,
      name: "Royal Mango Leaf Toran",
      price: 449,
      originalPrice: 599,
      images: [
        "/placeholder.svg?key=0jtih",
        "/placeholder.svg?key=0jtii",
        "/placeholder.svg?key=0jtij",
        "/placeholder.svg?key=0jtik",
      ],
      rating: 4.9,
      reviews: 89,
      category: "Wedding Torans",
      material: "Fresh Mango Leaves",
      size: "48 inches (4 feet)",
      weight: "150g",
      colors: ["Green"],
      inStock: true,
      stockCount: 8,
      description:
        "Elegant mango leaf toran symbolizing prosperity and new beginnings. Perfect for weddings, housewarmings, and auspicious occasions.",
      features: [
        "Made with fresh mango leaves",
        "Symbol of prosperity and growth",
        "Traditional wedding decoration",
        "Handwoven with cotton thread",
        "Natural and eco-friendly",
        "Blessed by traditional artisans",
      ],
      careInstructions: [
        "Keep away from moisture",
        "Store in a dry place",
        "Handle gently to prevent leaf damage",
        "Replace after 2-3 weeks for freshness",
        "Compost after use - completely biodegradable",
      ],
      shipping: {
        freeShipping: true,
        estimatedDays: "2-4 business days",
        returnPolicy: "5-day return policy (due to perishable nature)",
      },
    },
  }

  return products[id as keyof typeof products] || products["1"]
}

export default function ProductDetailPage() {
  const params = useParams()
  const product = getProductById(params.id as string)

  return (
    <div className="min-h-screen">
      <Navigation />

      <main className="container mx-auto px-4 py-8">
        {/* Breadcrumb */}
        <Breadcrumb className="mb-8">
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink href="/">Home</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbLink href="/shop">Shop</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>{product.name}</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>

        {/* Product Details */}
        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          <ProductImageGallery images={product.images} productName={product.name} />
          <ProductInfo product={product} />
        </div>

        {/* Product Reviews */}
        <ProductReviews productId={product.id} rating={product.rating} reviewCount={product.reviews} />

        {/* Related Products */}
        <RelatedProducts currentProductId={product.id} category={product.category} />
      </main>

      <Footer />
    </div>
  )
}
