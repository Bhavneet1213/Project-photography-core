"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function Expertises() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Expertises</h1>
        <p className="text-muted-foreground mt-2">
          Manage photography specializations and skills
        </p>
      </div>

      <Card className="shadow-sm">
        <CardHeader>
          <CardTitle>Expertise Management</CardTitle>
          <CardDescription>
            Coming soon - define and assign photography specializations
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">
            This section will include skill categories, certification tracking, and expertise assignments for photographers.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
