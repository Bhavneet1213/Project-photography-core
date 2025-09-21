import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Camera, Building2, ImageIcon, Users } from "lucide-react";
import { cn } from "@/lib/utils";

const stats = [
  {
    title: "Total Shoots",
    value: "124",
    description: "Active photography sessions",
    icon: ImageIcon,
    color: "text-primary"
  },
  {
    title: "Photographers",
    value: "18",
    description: "Professional photographers",
    icon: Camera,
    color: "text-primary"
  },
  {
    title: "Studios",
    value: "8",
    description: "Available studio locations",
    icon: Building2,
    color: "text-primary"
  },
  {
    title: "Active Clients",
    value: "67",
    description: "Current client portfolio",
    icon: Users,
    color: "text-primary"
  }
];

export default function Dashboard() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Dashboard</h1>
        <p className="text-muted-foreground mt-2">
          Photography operations overview
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <Card key={stat.title} className="shadow-sm">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                {stat.title}
              </CardTitle>
              <stat.icon className={cn("h-4 w-4", stat.color)} />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <p className="text-xs text-muted-foreground">
                {stat.description}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Recent Activity */}
      <Card className="shadow-sm">
        <CardHeader>
          <CardTitle>Recent Activity</CardTitle>
          <CardDescription>
            Latest updates from your photography operations
          </CardDescription>
              </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center space-x-4">
              <div className="w-2 h-2 bg-primary rounded-full"></div>
              <div className="flex-1">
                <p className="text-sm font-medium">New shoot scheduled</p>
                <p className="text-xs text-muted-foreground">Wedding shoot for Johnson Family - 2 hours ago</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="w-2 h-2 bg-primary rounded-full"></div>
              <div className="flex-1">
                <p className="text-sm font-medium">Photographer assigned</p>
                <p className="text-xs text-muted-foreground">Sarah Connor assigned to corporate event - 4 hours ago</p>
              </div>
            </div>
                     <div className="flex items-center space-x-4">
              <div className="w-2 h-2 bg-primary rounded-full"></div>
              <div className="flex-1">
                <p className="text-sm font-medium">Studio booking confirmed</p>
                <p className="text-xs text-muted-foreground">Studio A reserved for product shoot - 6 hours ago</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}