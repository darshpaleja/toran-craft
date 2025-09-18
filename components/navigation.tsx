"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Search, Menu, User } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { MiniCart } from "@/components/mini-cart"
import { cn } from "@/lib/utils"

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false)
  const pathname = usePathname()

  const isActiveLink = (href: string) => {
    if (href === "/") {
      return pathname === "/"
    }
    return pathname.startsWith(href)
  }

  return (
    <nav className="sticky top-0 z-50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b border-border">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-sm">T</span>
            </div>
            <span className="font-playfair font-bold text-xl text-foreground">Toran Craft</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link
              href="/"
              className={cn(
                "text-foreground hover:text-primary transition-colors",
                isActiveLink("/") && "text-primary font-medium",
              )}
            >
              Home
            </Link>
            <Link
              href="/shop"
              className={cn(
                "text-foreground hover:text-primary transition-colors",
                isActiveLink("/shop") && "text-primary font-medium",
              )}
            >
              Shop
            </Link>
            <Link
              href="/about"
              className={cn(
                "text-foreground hover:text-primary transition-colors",
                isActiveLink("/about") && "text-primary font-medium",
              )}
            >
              About
            </Link>
            <Link
              href="/contact"
              className={cn(
                "text-foreground hover:text-primary transition-colors",
                isActiveLink("/contact") && "text-primary font-medium",
              )}
            >
              Contact
            </Link>
          </div>

          {/* Search Bar */}
          <div className="hidden md:flex items-center space-x-4 flex-1 max-w-md mx-8">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
              <Input type="search" placeholder="Search for torans..." className="pl-10 bg-muted/50" />
            </div>
          </div>

          {/* Right Side Icons */}
          <div className="flex items-center space-x-4">
            <Link href="/auth/login">
              <Button variant="ghost" size="icon" className="hidden md:flex">
                <User className="w-5 h-5" />
              </Button>
            </Link>
            <MiniCart />

            {/* Mobile Menu */}
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="md:hidden">
                  <Menu className="w-5 h-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[300px] sm:w-[400px]">
                <div className="flex flex-col space-y-4 mt-8">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                    <Input type="search" placeholder="Search for torans..." className="pl-10" />
                  </div>
                  <Link
                    href="/"
                    className={cn(
                      "text-foreground hover:text-primary transition-colors py-2",
                      isActiveLink("/") && "text-primary font-medium",
                    )}
                    onClick={() => setIsOpen(false)}
                  >
                    Home
                  </Link>
                  <Link
                    href="/shop"
                    className={cn(
                      "text-foreground hover:text-primary transition-colors py-2",
                      isActiveLink("/shop") && "text-primary font-medium",
                    )}
                    onClick={() => setIsOpen(false)}
                  >
                    Shop
                  </Link>
                  <Link
                    href="/about"
                    className={cn(
                      "text-foreground hover:text-primary transition-colors py-2",
                      isActiveLink("/about") && "text-primary font-medium",
                    )}
                    onClick={() => setIsOpen(false)}
                  >
                    About
                  </Link>
                  <Link
                    href="/contact"
                    className={cn(
                      "text-foreground hover:text-primary transition-colors py-2",
                      isActiveLink("/contact") && "text-primary font-medium",
                    )}
                    onClick={() => setIsOpen(false)}
                  >
                    Contact
                  </Link>
                  <Link href="/auth/login" onClick={() => setIsOpen(false)}>
                    <Button variant="outline" className="justify-start bg-transparent w-full">
                      <User className="w-4 h-4 mr-2" />
                      Login / Register
                    </Button>
                  </Link>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </nav>
  )
}
