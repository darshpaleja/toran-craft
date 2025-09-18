import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Heart, Users, Leaf, Award } from "lucide-react"
import Link from "next/link"

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      <Navigation />

      <main>
        {/* Hero Section */}
        <section className="relative bg-gradient-to-br from-muted via-background to-card py-20">
          <div className="absolute inset-0 opacity-5">
            <div
              className="absolute inset-0"
              style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fillRule='evenodd'%3E%3Cg fill='%23ea580c' fillOpacity='0.1'%3E%3Ccircle cx='30' cy='30' r='4'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
              }}
            />
          </div>

          <div className="container mx-auto px-4 relative z-10">
            <div className="max-w-4xl mx-auto text-center space-y-8">
              <div className="space-y-4">
                <Badge className="bg-primary/10 text-primary border-primary/20">Our Story</Badge>
                <h1 className="font-playfair font-bold text-4xl md:text-5xl lg:text-6xl text-foreground leading-tight">
                  Preserving Tradition, One <span className="text-primary">Toran</span> at a Time
                </h1>
                <p className="text-xl text-muted-foreground leading-relaxed max-w-3xl mx-auto">
                  For over three generations, we've been crafting beautiful torans that welcome prosperity, joy, and
                  tradition into homes across India. Each piece tells a story of heritage, artistry, and the timeless
                  beauty of Indian craftsmanship.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Our Story Section */}
        <section className="py-16 bg-background">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                <div className="space-y-4">
                  <h2 className="font-playfair font-bold text-3xl text-foreground">
                    The Art of Traditional Craftsmanship
                  </h2>
                  <p className="text-muted-foreground leading-relaxed">
                    Our journey began in 1952 when our founder, Shri Ramesh Kumar, started creating torans in a small
                    village in Rajasthan. What started as a passion for preserving traditional art forms has grown into
                    a mission to bring authentic Indian craftsmanship to every home.
                  </p>
                  <p className="text-muted-foreground leading-relaxed">
                    Today, we work with over 200 skilled artisans across India, each bringing their unique regional
                    techniques and cultural heritage to our collection. From the vibrant marigolds of Maharashtra to the
                    intricate beadwork of Gujarat, every toran is a celebration of India's rich cultural diversity.
                  </p>
                </div>
                <Button asChild size="lg">
                  <Link href="/shop">Explore Our Collection</Link>
                </Button>
              </div>
              <div className="relative">
                <div className="aspect-square rounded-2xl overflow-hidden bg-card border border-border shadow-xl">
                  <img
                    src="/placeholder.svg?key=about1"
                    alt="Artisan crafting traditional toran"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-primary/10 rounded-full blur-xl" />
                <div className="absolute -top-6 -right-6 w-24 h-24 bg-secondary/10 rounded-full blur-xl" />
              </div>
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="py-16 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="font-playfair font-bold text-3xl md:text-4xl text-foreground mb-4">
                Our Values & Commitment
              </h2>
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                Every toran we create is guided by our core values of authenticity, sustainability, and social
                responsibility.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              <Card className="text-center hover:shadow-lg transition-shadow duration-300">
                <CardContent className="p-6 space-y-4">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                    <Heart className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="font-semibold text-lg">Handmade with Love</h3>
                  <p className="text-sm text-muted-foreground">
                    Every toran is carefully handcrafted by skilled artisans who pour their heart and soul into each
                    piece.
                  </p>
                </CardContent>
              </Card>

              <Card className="text-center hover:shadow-lg transition-shadow duration-300">
                <CardContent className="p-6 space-y-4">
                  <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mx-auto">
                    <Leaf className="w-8 h-8 text-secondary" />
                  </div>
                  <h3 className="font-semibold text-lg">Eco-Friendly</h3>
                  <p className="text-sm text-muted-foreground">
                    We use only natural, biodegradable materials and sustainable practices in our production process.
                  </p>
                </CardContent>
              </Card>

              <Card className="text-center hover:shadow-lg transition-shadow duration-300">
                <CardContent className="p-6 space-y-4">
                  <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto">
                    <Users className="w-8 h-8 text-accent" />
                  </div>
                  <h3 className="font-semibold text-lg">Supporting Artisans</h3>
                  <p className="text-sm text-muted-foreground">
                    We provide fair wages and stable employment to rural artisans, helping preserve traditional skills.
                  </p>
                </CardContent>
              </Card>

              <Card className="text-center hover:shadow-lg transition-shadow duration-300">
                <CardContent className="p-6 space-y-4">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                    <Award className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="font-semibold text-lg">Quality Assured</h3>
                  <p className="text-sm text-muted-foreground">
                    Each toran undergoes rigorous quality checks to ensure it meets our high standards of excellence.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Artisan Stories Section */}
        <section className="py-16 bg-background">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="font-playfair font-bold text-3xl md:text-4xl text-foreground mb-4">Meet Our Artisans</h2>
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                The talented hands and creative minds behind every beautiful toran in our collection.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              <Card className="overflow-hidden hover:shadow-lg transition-shadow duration-300">
                <div className="aspect-square overflow-hidden">
                  <img
                    src="/placeholder.svg?key=artisan1"
                    alt="Meera Devi - Master Craftsperson"
                    className="w-full h-full object-cover"
                  />
                </div>
                <CardContent className="p-6 space-y-3">
                  <h3 className="font-semibold text-lg">Meera Devi</h3>
                  <p className="text-sm text-primary font-medium">Master Craftsperson - Rajasthan</p>
                  <p className="text-sm text-muted-foreground">
                    With 25 years of experience, Meera specializes in traditional Rajasthani mirror work and has trained
                    over 50 women in her village in the art of toran making.
                  </p>
                </CardContent>
              </Card>

              <Card className="overflow-hidden hover:shadow-lg transition-shadow duration-300">
                <div className="aspect-square overflow-hidden">
                  <img
                    src="/placeholder.svg?key=artisan2"
                    alt="Ravi Kumar - Beadwork Specialist"
                    className="w-full h-full object-cover"
                  />
                </div>
                <CardContent className="p-6 space-y-3">
                  <h3 className="font-semibold text-lg">Ravi Kumar</h3>
                  <p className="text-sm text-primary font-medium">Beadwork Specialist - Gujarat</p>
                  <p className="text-sm text-muted-foreground">
                    Ravi's intricate beadwork torans are renowned for their precision and beauty. He learned this craft
                    from his grandfather and continues the family tradition.
                  </p>
                </CardContent>
              </Card>

              <Card className="overflow-hidden hover:shadow-lg transition-shadow duration-300">
                <div className="aspect-square overflow-hidden">
                  <img
                    src="/placeholder.svg?key=artisan3"
                    alt="Lakshmi Bai - Floral Designer"
                    className="w-full h-full object-cover"
                  />
                </div>
                <CardContent className="p-6 space-y-3">
                  <h3 className="font-semibold text-lg">Lakshmi Bai</h3>
                  <p className="text-sm text-primary font-medium">Floral Designer - Maharashtra</p>
                  <p className="text-sm text-muted-foreground">
                    Lakshmi creates stunning fresh flower torans using traditional techniques passed down through
                    generations. Her marigold torans are especially popular during festivals.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Contact CTA Section */}
        <section className="py-16 bg-primary/5">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center space-y-8">
              <div className="space-y-4">
                <h2 className="font-playfair font-bold text-3xl md:text-4xl text-foreground">
                  Ready to Bring Tradition Home?
                </h2>
                <p className="text-muted-foreground text-lg">
                  Discover our beautiful collection of handcrafted torans or get in touch to learn more about our story.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button asChild size="lg" className="text-lg px-8">
                  <Link href="/shop">Shop Collection</Link>
                </Button>
                <Button variant="outline" size="lg" className="text-lg px-8 bg-transparent">
                  <Link href="/contact">Contact Us</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
