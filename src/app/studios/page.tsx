// app/studios/page.tsx
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function Studios() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Studios</h1>
        <p className="text-muted-foreground mt-2">
          Manage studio locations and bookings
        </p>
      </div>

      <Card className="shadow-sm">
        <CardHeader>
          <CardTitle>Studio Management</CardTitle>
          <CardDescription>
            Coming soon - manage studio locations, equipment, and availability
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">
            This section will include studio details, equipment lists, booking calendars, and pricing management.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
