"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"

export function SpecialOffers() {
  const [timeLeft, setTimeLeft] = useState({
    days: 5,
    hours: 12,
    minutes: 30,
    seconds: 45,
  })

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 }
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 }
        } else if (prev.hours > 0) {
          return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 }
        } else if (prev.days > 0) {
          return { ...prev, days: prev.days - 1, hours: 23, minutes: 59, seconds: 59 }
        }
        return prev
      })
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  return (
    <section className="py-16 bg-gradient-to-r from-primary/10 via-secondary/10 to-accent/10">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <Badge className="mb-4 bg-primary/20 text-primary border-primary/30">Limited Time Offer</Badge>
          <h2 className="font-playfair text-3xl md:text-4xl font-bold text-foreground mb-4">
            Festival Sale - Up to 40% Off!
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Celebrate the festive season with our biggest sale of the year. Hurry, limited stock available!
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <Card className="border-0 shadow-2xl overflow-hidden">
            <div className="bg-gradient-to-r from-primary to-secondary p-8 text-center">
              <h3 className="font-playfair text-2xl md:text-3xl font-bold text-white mb-4">
                Diwali Special Collection
              </h3>
              <p className="text-white/90 mb-6">
                Get up to 40% off on all Diwali torans and free shipping on orders above ₹999
              </p>

              {/* Countdown Timer */}
              <div className="flex justify-center items-center space-x-4 mb-6">
                <div className="bg-white/20 rounded-lg p-3 min-w-[60px]">
                  <div className="text-2xl font-bold text-white">{timeLeft.days}</div>
                  <div className="text-xs text-white/80">DAYS</div>
                </div>
                <div className="text-white text-2xl">:</div>
                <div className="bg-white/20 rounded-lg p-3 min-w-[60px]">
                  <div className="text-2xl font-bold text-white">{timeLeft.hours}</div>
                  <div className="text-xs text-white/80">HOURS</div>
                </div>
                <div className="text-white text-2xl">:</div>
                <div className="bg-white/20 rounded-lg p-3 min-w-[60px]">
                  <div className="text-2xl font-bold text-white">{timeLeft.minutes}</div>
                  <div className="text-xs text-white/80">MINS</div>
                </div>
                <div className="text-white text-2xl">:</div>
                <div className="bg-white/20 rounded-lg p-3 min-w-[60px]">
                  <div className="text-2xl font-bold text-white">{timeLeft.seconds}</div>
                  <div className="text-xs text-white/80">SECS</div>
                </div>
              </div>

              <Link href="/shop?sale=true">
                <Button size="lg" className="bg-white text-primary hover:bg-white/90 font-semibold px-8">
                  Shop Sale Now
                </Button>
              </Link>
            </div>

            <CardContent className="p-8">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3">
                    <span className="text-2xl">🎉</span>
                  </div>
                  <h4 className="font-semibold text-foreground mb-2">Up to 40% Off</h4>
                  <p className="text-sm text-muted-foreground">On all festive collections</p>
                </div>
                <div className="text-center">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3">
                    <span className="text-2xl">🚚</span>
                  </div>
                  <h4 className="font-semibold text-foreground mb-2">Free Shipping</h4>
                  <p className="text-sm text-muted-foreground">On orders above ₹999</p>
                </div>
                <div className="text-center">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3">
                    <span className="text-2xl">🎁</span>
                  </div>
                  <h4 className="font-semibold text-foreground mb-2">Gift Wrapping</h4>
                  <p className="text-sm text-muted-foreground">Complimentary on all orders</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
