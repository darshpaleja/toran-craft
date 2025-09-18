import { Star } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

export function CustomerTestimonials() {
  const testimonials = [
    {
      name: "Priya Sharma",
      location: "Mumbai, Maharashtra",
      rating: 5,
      text: "The quality of the Diwali toran I ordered exceeded my expectations! The intricate handwork and vibrant colors made our home look absolutely stunning during the festival.",
      image: "/indian-woman-smiling.png",
    },
    {
      name: "Rajesh Kumar",
      location: "Delhi, NCR",
      rating: 5,
      text: "Ordered a wedding toran for my daughter's marriage. The craftsmanship is exceptional and it arrived perfectly packaged. Highly recommend Toran Craft!",
      image: "/indian-man-smiling-portrait.png",
    },
    {
      name: "Meera Patel",
      location: "Ahmedabad, Gujarat",
      rating: 5,
      text: "I love how these torans have transformed my home entrance. The daily décor collection is perfect for adding that traditional touch to modern homes.",
      image: "/indian-woman-happy-portrait.jpg",
    },
    {
      name: "Anita Reddy",
      location: "Hyderabad, Telangana",
      rating: 5,
      text: "Fast delivery and beautiful packaging! The toran quality is amazing and the customer service team was very helpful throughout my purchase.",
      image: "/placeholder-h8gzw.png",
    },
  ]

  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="font-playfair text-3xl md:text-4xl font-bold text-foreground mb-4">What Our Customers Say</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Join thousands of satisfied customers who have transformed their homes with our handcrafted torans
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="border-0 shadow-lg hover:shadow-xl transition-shadow duration-300">
              <CardContent className="p-6">
                <div className="flex items-center mb-4">
                  <img
                    src={testimonial.image || "/placeholder.svg"}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover mr-3"
                  />
                  <div>
                    <h4 className="font-semibold text-foreground">{testimonial.name}</h4>
                    <p className="text-sm text-muted-foreground">{testimonial.location}</p>
                  </div>
                </div>

                <div className="flex items-center mb-3">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>

                <p className="text-muted-foreground text-sm leading-relaxed">"{testimonial.text}"</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
