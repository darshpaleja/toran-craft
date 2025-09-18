import { Navigation } from "@/components/navigation"
import { HeroSection } from "@/components/hero-section"
import { FeaturedProducts } from "@/components/featured-products"
import { FestiveCollections } from "@/components/festive-collections"
import { CustomerTestimonials } from "@/components/customer-testimonials"
import { HowItsMade } from "@/components/how-its-made"
import { SpecialOffers } from "@/components/special-offers"
import { BlogSection } from "@/components/blog-section"
import { Footer } from "@/components/footer"

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <Navigation />
      <main>
        <HeroSection />
        <FeaturedProducts />
        <FestiveCollections />
        <CustomerTestimonials />
        <HowItsMade />
        <SpecialOffers />
        <BlogSection />
      </main>
      <Footer />
    </div>
  )
}
