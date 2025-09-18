"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Slider } from "@/components/ui/slider"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { X } from "lucide-react"

export function ProductFilters() {
  const [priceRange, setPriceRange] = useState([0, 1000])
  const [selectedCategories, setSelectedCategories] = useState<string[]>([])
  const [selectedMaterials, setSelectedMaterials] = useState<string[]>([])
  const [selectedColors, setSelectedColors] = useState<string[]>([])

  const categories = [
    { id: "festival", name: "Festival Torans", count: 45 },
    { id: "wedding", name: "Wedding Torans", count: 32 },
    { id: "daily", name: "Daily Use", count: 28 },
    { id: "religious", name: "Religious", count: 51 },
  ]

  const materials = [
    { id: "marigold", name: "Marigold", count: 67 },
    { id: "mango-leaves", name: "Mango Leaves", count: 43 },
    { id: "roses", name: "Rose Petals", count: 38 },
    { id: "fabric", name: "Fabric", count: 29 },
    { id: "beads", name: "Beads", count: 22 },
  ]

  const colors = [
    { id: "orange", name: "Orange", color: "#ea580c" },
    { id: "yellow", name: "Yellow", color: "#eab308" },
    { id: "red", name: "Red", color: "#dc2626" },
    { id: "green", name: "Green", color: "#16a34a" },
    { id: "pink", name: "Pink", color: "#ec4899" },
    { id: "white", name: "White", color: "#ffffff" },
  ]

  const handleCategoryChange = (categoryId: string, checked: boolean) => {
    if (checked) {
      setSelectedCategories([...selectedCategories, categoryId])
    } else {
      setSelectedCategories(selectedCategories.filter((id) => id !== categoryId))
    }
  }

  const handleMaterialChange = (materialId: string, checked: boolean) => {
    if (checked) {
      setSelectedMaterials([...selectedMaterials, materialId])
    } else {
      setSelectedMaterials(selectedMaterials.filter((id) => id !== materialId))
    }
  }

  const handleColorChange = (colorId: string, checked: boolean) => {
    if (checked) {
      setSelectedColors([...selectedColors, colorId])
    } else {
      setSelectedColors(selectedColors.filter((id) => id !== colorId))
    }
  }

  const clearAllFilters = () => {
    setPriceRange([0, 1000])
    setSelectedCategories([])
    setSelectedMaterials([])
    setSelectedColors([])
  }

  const activeFiltersCount = selectedCategories.length + selectedMaterials.length + selectedColors.length

  return (
    <div className="space-y-6">
      {/* Active Filters */}
      {activeFiltersCount > 0 && (
        <Card>
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-sm">Active Filters</CardTitle>
              <Button variant="ghost" size="sm" onClick={clearAllFilters}>
                Clear All
              </Button>
            </div>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="flex flex-wrap gap-2">
              {selectedCategories.map((categoryId) => {
                const category = categories.find((c) => c.id === categoryId)
                return (
                  <Badge key={categoryId} variant="secondary" className="text-xs">
                    {category?.name}
                    <X
                      className="w-3 h-3 ml-1 cursor-pointer"
                      onClick={() => handleCategoryChange(categoryId, false)}
                    />
                  </Badge>
                )
              })}
              {selectedMaterials.map((materialId) => {
                const material = materials.find((m) => m.id === materialId)
                return (
                  <Badge key={materialId} variant="secondary" className="text-xs">
                    {material?.name}
                    <X
                      className="w-3 h-3 ml-1 cursor-pointer"
                      onClick={() => handleMaterialChange(materialId, false)}
                    />
                  </Badge>
                )
              })}
              {selectedColors.map((colorId) => {
                const color = colors.find((c) => c.id === colorId)
                return (
                  <Badge key={colorId} variant="secondary" className="text-xs">
                    {color?.name}
                    <X className="w-3 h-3 ml-1 cursor-pointer" onClick={() => handleColorChange(colorId, false)} />
                  </Badge>
                )
              })}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Price Range */}
      <Card>
        <CardHeader>
          <CardTitle className="text-sm">Price Range</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <Slider value={priceRange} onValueChange={setPriceRange} max={1000} min={0} step={50} className="w-full" />
            <div className="flex justify-between text-sm text-muted-foreground">
              <span>₹{priceRange[0]}</span>
              <span>₹{priceRange[1]}</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Categories */}
      <Card>
        <CardHeader>
          <CardTitle className="text-sm">Categories</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {categories.map((category) => (
              <div key={category.id} className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id={category.id}
                    checked={selectedCategories.includes(category.id)}
                    onCheckedChange={(checked) => handleCategoryChange(category.id, checked as boolean)}
                  />
                  <label htmlFor={category.id} className="text-sm cursor-pointer">
                    {category.name}
                  </label>
                </div>
                <span className="text-xs text-muted-foreground">({category.count})</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Materials */}
      <Card>
        <CardHeader>
          <CardTitle className="text-sm">Materials</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {materials.map((material) => (
              <div key={material.id} className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id={material.id}
                    checked={selectedMaterials.includes(material.id)}
                    onCheckedChange={(checked) => handleMaterialChange(material.id, checked as boolean)}
                  />
                  <label htmlFor={material.id} className="text-sm cursor-pointer">
                    {material.name}
                  </label>
                </div>
                <span className="text-xs text-muted-foreground">({material.count})</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Colors */}
      <Card>
        <CardHeader>
          <CardTitle className="text-sm">Colors</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-3 gap-3">
            {colors.map((color) => (
              <div key={color.id} className="flex flex-col items-center space-y-2">
                <div
                  className={`w-8 h-8 rounded-full border-2 cursor-pointer transition-all ${
                    selectedColors.includes(color.id)
                      ? "border-primary scale-110"
                      : "border-border hover:border-primary/50"
                  }`}
                  style={{ backgroundColor: color.color }}
                  onClick={() => handleColorChange(color.id, !selectedColors.includes(color.id))}
                />
                <span className="text-xs text-center">{color.name}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
