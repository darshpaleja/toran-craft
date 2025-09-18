import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

export function FestiveCollections() {
  const collections = [
    {
      title: "Diwali Torans",
      description:
        "Illuminate your home with our stunning Diwali collection featuring golden threads and vibrant marigold patterns.",
      image: "/placeholder-rjaqt.png",
      link: "/shop?category=diwali",
    },
    {
      title: "Wedding Torans",
      description:
        "Celebrate love with our elegant wedding torans adorned with pearls, mirrors, and traditional motifs.",
      image: "/placeholder-2wfyx.png",
      link: "/shop?category=wedding",
    },
    {
      title: "Daily Décor Torans",
      description: "Transform your everyday space with our contemporary torans perfect for modern homes.",
      image: "/placeholder-sxkr3.png",
      link: "/shop?category=daily",
    },
  ]

  return (
    <section className="py-16 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="font-playfair text-3xl md:text-4xl font-bold text-foreground mb-4">Festive Collections</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Discover our curated collections designed for every celebration and occasion
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {collections.map((collection, index) => (
            <Card
              key={index}
              className="group overflow-hidden border-0 shadow-lg hover:shadow-xl transition-all duration-300"
            >
              <div className="relative overflow-hidden">
                <img
                  src={collection.image || "/placeholder.svg"}
                  alt={collection.title}
                  className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <h3 className="font-playfair text-xl font-bold mb-2">{collection.title}</h3>
                </div>
              </div>
              <CardContent className="p-6">
                <p className="text-muted-foreground mb-4">{collection.description}</p>
                <Link href={collection.link}>
                  <Button className="w-full bg-primary hover:bg-primary/90">Explore Collection</Button>
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
