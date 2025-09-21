"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"

export default function Coupons() {
  const [code, setCode] = useState("")
  const [discount, setDiscount] = useState("")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("New coupon:", { code, discount })
    // TODO: call your Next.js API endpoint to save coupon
    setCode("")
    setDiscount("")
  }

  return (
    <div className="space-y-6">
      {/* Page header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground">Coupons</h1>
        <p className="text-muted-foreground mt-2">
          Manage promotional offers and discounts
        </p>
      </div>

      {/* Coupon Management Card */}
      <Card className="shadow-sm">
        <CardHeader>
          <CardTitle>Coupon Management</CardTitle>
          <CardDescription>
            Create and manage promotional codes and discounts
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <Label htmlFor="code">Coupon Code</Label>
              <Input
                id="code"
                value={code}
                onChange={(e) => setCode(e.target.value)}
                placeholder="SUMMER25"
                required
              />
            </div>
            <div>
              <Label htmlFor="discount">Discount %</Label>
              <Input
                id="discount"
                type="number"
                value={discount}
                onChange={(e) => setDiscount(e.target.value)}
                placeholder="25"
                required
              />
            </div>
            <Button type="submit" className="w-full">Create Coupon</Button>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
