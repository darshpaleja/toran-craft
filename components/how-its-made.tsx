import { Card, CardContent } from "@/components/ui/card"

export function HowItsMade() {
  const steps = [
    {
      step: "1",
      title: "Design & Planning",
      description:
        "Our skilled artisans begin with traditional patterns passed down through generations, carefully planning each intricate detail.",
      image: "/placeholder-pvlry.png",
    },
    {
      step: "2",
      title: "Material Selection",
      description:
        "We handpick premium fabrics, threads, beads, and mirrors, ensuring only the finest materials are used in our torans.",
      image: "/placeholder-2xnqo.png",
    },
    {
      step: "3",
      title: "Handcrafting Process",
      description:
        "Each toran is meticulously handcrafted using traditional techniques, with every stitch and embellishment placed with care.",
      image: "/placeholder-la7bp.png",
    },
    {
      step: "4",
      title: "Quality Check & Finishing",
      description:
        "Every piece undergoes rigorous quality inspection before being carefully packaged and prepared for delivery.",
      image: "/placeholder-7hxg2.png",
    },
  ]

  return (
    <section className="py-16 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="font-playfair text-3xl md:text-4xl font-bold text-foreground mb-4">How Our Torans Are Made</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Discover the traditional craftsmanship and dedication that goes into creating each handmade toran
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <Card
              key={index}
              className="border-0 shadow-lg hover:shadow-xl transition-shadow duration-300 overflow-hidden"
            >
              <div className="relative">
                <img src={step.image || "/placeholder.svg"} alt={step.title} className="w-full h-48 object-cover" />
                <div className="absolute top-4 left-4 w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                  <span className="text-primary-foreground font-bold text-sm">{step.step}</span>
                </div>
              </div>
              <CardContent className="p-6">
                <h3 className="font-playfair text-lg font-bold text-foreground mb-3">{step.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{step.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
