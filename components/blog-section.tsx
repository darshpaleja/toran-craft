import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Calendar, ArrowRight } from "lucide-react"

export function BlogSection() {
  const articles = [
    {
      title: "5 Ways to Style Your Home Entrance with Traditional Torans",
      excerpt:
        "Discover creative ways to incorporate traditional torans into modern home décor and create a welcoming entrance that reflects your cultural heritage.",
      image: "/placeholder-irpwa.png",
      category: "Home Décor",
      date: "December 15, 2024",
      readTime: "5 min read",
      slug: "style-home-entrance-traditional-torans",
    },
    {
      title: "The Rich History and Cultural Significance of Indian Torans",
      excerpt:
        "Explore the fascinating history behind torans, their cultural significance in Indian traditions, and how they've evolved through generations.",
      image: "/placeholder-yisa2.png",
      category: "Culture & Tradition",
      date: "December 12, 2024",
      readTime: "7 min read",
      slug: "history-cultural-significance-indian-torans",
    },
    {
      title: "DIY Toran Care: How to Maintain Your Handcrafted Decorations",
      excerpt:
        "Learn essential tips and techniques to preserve the beauty and longevity of your handcrafted torans with proper care and maintenance.",
      image: "/placeholder-d3in7.png",
      category: "Care Tips",
      date: "December 10, 2024",
      readTime: "4 min read",
      slug: "diy-toran-care-maintenance-tips",
    },
  ]

  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="font-playfair text-3xl md:text-4xl font-bold text-foreground mb-4">Latest from Our Blog</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Discover home décor tips, cultural insights, and craft traditions from our expert team
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {articles.map((article, index) => (
            <Card
              key={index}
              className="group border-0 shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden"
            >
              <div className="relative overflow-hidden">
                <img
                  src={article.image || "/placeholder.svg"}
                  alt={article.title}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <Badge className="absolute top-4 left-4 bg-primary/90 text-primary-foreground">
                  {article.category}
                </Badge>
              </div>

              <CardContent className="p-6">
                <div className="flex items-center text-sm text-muted-foreground mb-3">
                  <Calendar className="w-4 h-4 mr-2" />
                  <span>{article.date}</span>
                  <span className="mx-2">•</span>
                  <span>{article.readTime}</span>
                </div>

                <h3 className="font-playfair text-lg font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
                  {article.title}
                </h3>

                <p className="text-muted-foreground text-sm leading-relaxed mb-4">{article.excerpt}</p>

                <Link
                  href={`/blog/${article.slug}`}
                  className="inline-flex items-center text-primary hover:text-primary/80 transition-colors font-medium text-sm"
                >
                  Read More
                  <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center">
          <Link href="/blog">
            <Button
              variant="outline"
              size="lg"
              className="border-primary text-primary hover:bg-primary hover:text-primary-foreground bg-transparent"
            >
              View All Articles
            </Button>
          </Link>
        </div>
      </div>
    </section>
  )
}
