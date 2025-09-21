// app/ranking/page.tsx
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function Ranking() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Ranking</h1>
        <p className="text-muted-foreground mt-2">
          Performance rankings and analytics
        </p>
      </div>

      <Card className="shadow-sm">
        <CardHeader>
          <CardTitle>Performance Rankings</CardTitle>
          <CardDescription>
            Coming soon - photographer and studio performance metrics
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">
            This section will include performance rankings, client satisfaction scores, and productivity analytics.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
