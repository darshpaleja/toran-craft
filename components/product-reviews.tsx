"use client"

import { useState } from "react"
import { Star, ThumbsUp, ThumbsDown } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"

interface ProductReviewsProps {
  productId: number
  rating: number
  reviewCount: number
}

const mockReviews = [
  {
    id: 1,
    user: {
      name: "Priya Sharma",
      avatar: "/placeholder.svg?key=user1",
      verified: true,
    },
    rating: 5,
    date: "2024-01-15",
    title: "Beautiful and authentic!",
    content:
      "This toran is absolutely gorgeous! The marigold flowers are fresh and the craftsmanship is excellent. Perfect for our Diwali celebrations. Highly recommended!",
    helpful: 12,
    images: ["/placeholder.svg?key=review1", "/placeholder.svg?key=review2"],
  },
  {
    id: 2,
    user: {
      name: "Rajesh Kumar",
      avatar: "/placeholder.svg?key=user2",
      verified: true,
    },
    rating: 4,
    date: "2024-01-10",
    title: "Good quality, fast delivery",
    content:
      "Nice toran with good quality materials. Delivery was faster than expected. Only minor issue was some flowers were slightly wilted, but overall very satisfied.",
    helpful: 8,
    images: [],
  },
  {
    id: 3,
    user: {
      name: "Meera Patel",
      avatar: "/placeholder.svg?key=user3",
      verified: false,
    },
    rating: 5,
    date: "2024-01-05",
    title: "Perfect for festivals!",
    content:
      "Exactly what I was looking for! The colors are vibrant and it looks amazing on our door. Great value for money.",
    helpful: 15,
    images: ["/placeholder.svg?key=review3"],
  },
]

const ratingDistribution = [
  { stars: 5, count: 78, percentage: 63 },
  { stars: 4, count: 32, percentage: 26 },
  { stars: 3, count: 10, percentage: 8 },
  { stars: 2, count: 3, percentage: 2 },
  { stars: 1, count: 1, percentage: 1 },
]

export function ProductReviews({ productId, rating, reviewCount }: ProductReviewsProps) {
  const [sortBy, setSortBy] = useState("helpful")

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <h2 className="font-playfair font-bold text-2xl text-foreground">Customer Reviews</h2>
        <Button variant="outline">Write a Review</Button>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Rating Summary */}
        <div className="lg:col-span-1">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Overall Rating</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="text-center">
                <div className="text-4xl font-bold text-primary">{rating}</div>
                <div className="flex items-center justify-center mt-2">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-5 h-5 ${i < Math.floor(rating) ? "text-yellow-400 fill-current" : "text-gray-300"}`}
                    />
                  ))}
                </div>
                <p className="text-sm text-muted-foreground mt-1">Based on {reviewCount} reviews</p>
              </div>

              <div className="space-y-2">
                {ratingDistribution.map((item) => (
                  <div key={item.stars} className="flex items-center space-x-2 text-sm">
                    <span className="w-8">{item.stars}★</span>
                    <Progress value={item.percentage} className="flex-1" />
                    <span className="w-8 text-muted-foreground">{item.count}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Reviews List */}
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">
              Showing {mockReviews.length} of {reviewCount} reviews
            </span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="text-sm border border-border rounded-md px-3 py-1 bg-background"
            >
              <option value="helpful">Most Helpful</option>
              <option value="recent">Most Recent</option>
              <option value="rating-high">Highest Rating</option>
              <option value="rating-low">Lowest Rating</option>
            </select>
          </div>

          <div className="space-y-6">
            {mockReviews.map((review) => (
              <Card key={review.id}>
                <CardContent className="p-6">
                  <div className="space-y-4">
                    {/* Review Header */}
                    <div className="flex items-start justify-between">
                      <div className="flex items-center space-x-3">
                        <Avatar>
                          <AvatarImage src={review.user.avatar || "/placeholder.svg"} />
                          <AvatarFallback>
                            {review.user.name
                              .split(" ")
                              .map((n) => n[0])
                              .join("")}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <div className="flex items-center space-x-2">
                            <span className="font-medium">{review.user.name}</span>
                            {review.user.verified && (
                              <Badge variant="secondary" className="text-xs">
                                Verified Purchase
                              </Badge>
                            )}
                          </div>
                          <div className="flex items-center space-x-2 mt-1">
                            <div className="flex items-center">
                              {[...Array(5)].map((_, i) => (
                                <Star
                                  key={i}
                                  className={`w-4 h-4 ${
                                    i < review.rating ? "text-yellow-400 fill-current" : "text-gray-300"
                                  }`}
                                />
                              ))}
                            </div>
                            <span className="text-sm text-muted-foreground">
                              {new Date(review.date).toLocaleDateString()}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Review Content */}
                    <div className="space-y-2">
                      <h4 className="font-medium">{review.title}</h4>
                      <p className="text-muted-foreground leading-relaxed">{review.content}</p>
                    </div>

                    {/* Review Images */}
                    {review.images.length > 0 && (
                      <div className="flex space-x-2">
                        {review.images.map((image, index) => (
                          <img
                            key={index}
                            src={image || "/placeholder.svg"}
                            alt={`Review image ${index + 1}`}
                            className="w-16 h-16 object-cover rounded-md border border-border"
                          />
                        ))}
                      </div>
                    )}

                    {/* Review Actions */}
                    <div className="flex items-center justify-between pt-2 border-t border-border">
                      <div className="flex items-center space-x-4">
                        <Button variant="ghost" size="sm">
                          <ThumbsUp className="w-4 h-4 mr-1" />
                          Helpful ({review.helpful})
                        </Button>
                        <Button variant="ghost" size="sm">
                          <ThumbsDown className="w-4 h-4 mr-1" />
                          Not Helpful
                        </Button>
                      </div>
                      <Button variant="ghost" size="sm">
                        Report
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center">
            <Button variant="outline">Load More Reviews</Button>
          </div>
        </div>
      </div>
    </div>
  )
}
