"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { toast } from "@/components/ui/toast"
import { Trash2, X } from "lucide-react"
import { format } from "date-fns"
import { Toaster } from "@/components/ui/Toaster"




interface Client {
  id: string;
  name: string;
}

interface Photographer {
  id: string;
  name: string;
}

interface Editor {
  id: string;
  name: string;
}

interface Shoot {
  id: string;
  clientName: string;
  shootType: string;
  location: string;
  overallDeliverables: string;
  shootStartDate: string;
  shootEndDate: string;
  photographerTeam: string[];
  photographerNotes: string;
  editorTeam: string[];
  editorNotes: string;
  createdAt: string;
}

const shootTypes = [
  { value: "RE", label: "Real Estate" },
  { value: "DR", label: "Drone" },
  { value: "EV", label: "Event" },
  { value: "VT", label: "Virtual Tour" },
  { value: "PC", label: "Product/Commercial" }
];

export default function Shoots() {
//   const { toast } = useToast();
  const [formData, setFormData] = useState({
    shootId: `SHOOT_${Date.now()}`,
    clientName: "",
    shootType: "",
    location: "",
    overallDeliverables: "",
    shootStartDate: "",
    shootEndDate: "",
    photographerTeam: [] as string[],
    photographerNotes: "",
    editorTeam: [] as string[],
    editorNotes: ""
  });

  const [clients, setClients] = useState<Client[]>([]);
  const [photographers, setPhotographers] = useState<Photographer[]>([]);
  const [editors, setEditors] = useState<Editor[]>([]);
  const [shoots, setShoots] = useState<Shoot[]>([]);
  const [loading, setLoading] = useState(false);

  // Mock data - replace with actual API calls
  useEffect(() => {
    // Mock clients
    setClients([
      { id: "1", name: "Johnson Family" },
      { id: "2", name: "TechCorp Inc." },
      { id: "3", name: "Smith Wedding" },
      { id: "4", name: "Downtown Properties" }
    ]);

    // Mock photographers
    setPhotographers([
      { id: "1", name: "Sarah Connor" },
      { id: "2", name: "Mike Johnson" },
      { id: "3", name: "Emma Davis" },
      { id: "4", name: "Alex Smith" }
    ]);

    // Mock editors
    setEditors([
      { id: "1", name: "John Doe" },
      { id: "2", name: "Jane Smith" },
      { id: "3", name: "Bob Wilson" }
    ]);

    // Mock shoots data
    setShoots([
      {
        id: "SHOOT_1700000001",
        clientName: "Johnson Family",
        shootType: "EV",
        location: "Central Park",
        overallDeliverables: "Wedding photos and video",
        shootStartDate: "2024-01-15T09:00:00",
        shootEndDate: "2024-01-15T18:00:00",
        photographerTeam: ["Sarah Connor", "Mike Johnson"],
        photographerNotes: "Bring extra lighting equipment",
        editorTeam: ["John Doe"],
        editorNotes: "Focus on color grading",
        createdAt: "2024-01-10T10:00:00"
      }
    ]);
  }, []);

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const addTeamMember = (team: 'photographerTeam' | 'editorTeam', member: string) => {
    if (member && !formData[team].includes(member)) {
      setFormData(prev => ({
        ...prev,
        [team]: [...prev[team], member]
      }));
    }
  };

  const removeTeamMember = (team: 'photographerTeam' | 'editorTeam', member: string) => {
    setFormData(prev => ({
      ...prev,
      [team]: prev[team].filter(m => m !== member)
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Replace with actual API call
      const response = await fetch('/api/shoots', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      if (response.ok) {
        toast({
          title: "Success!",
          description: "Shoot created successfully",
        //   className: "bg-success text-success-foreground"
        });
        
        // Reset form
        setFormData({
          shootId: `SHOOT_${Date.now()}`,
          clientName: "",
          shootType: "",
          location: "",
          overallDeliverables: "",
          shootStartDate: "",
          shootEndDate: "",
          photographerTeam: [],
          photographerNotes: "",
          editorTeam: [],
          editorNotes: ""
        });
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to create shoot",
        // variant: "destructive"
      });
    }

    setLoading(false);
  };

  const deleteShoot = async (shootId: string) => {
    try {
      // Replace with actual API call
      const response = await fetch(`/api/shoots/${shootId}`, {
        method: 'DELETE'
      });

      if (response.ok) {
        setShoots(prev => prev.filter(shoot => shoot.id !== shootId));
        toast({
          title: "Success!",
          description: "Shoot deleted successfully",
        //   className: "bg-success text-success-foreground"
        });
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to delete shoot",
        // variant: "destructive"
      });
    }
  };

  return (
    <div className="space-y-6">
              <Toaster />

      <div>
        <h1 className="text-3xl font-bold text-foreground">Shoots Management</h1>
        <p className="text-muted-foreground mt-2">
          Create and manage photography shoots
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Create Shoot Form */}
        <Card className="shadow-sm">
          <CardHeader>
            <CardTitle>Create New Shoot</CardTitle>
            <CardDescription>
              Fill in the details to schedule a new photography shoot
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="shootId">Shoot ID</Label>
                <Input
                  id="shootId"
                  value={formData.shootId}
                  onChange={(e) => handleInputChange('shootId', e.target.value)}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="clientName">Client Name</Label>
                <Select 
                  value={formData.clientName} 
                  onValueChange={(value) => handleInputChange('clientName', value)}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select a client" />
                  </SelectTrigger>
                  <SelectContent>
                    {clients.map((client) => (
                      <SelectItem key={client.id} value={client.name}>
                        {client.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="shootType">Shoot Type</Label>
                <Select 
                  value={formData.shootType} 
                  onValueChange={(value) => handleInputChange('shootType', value)}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select shoot type" />
                  </SelectTrigger>
                  <SelectContent>
                    {shootTypes.map((type) => (
                      <SelectItem key={type.value} value={type.value}>
                        {type.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="location">Location</Label>
                <Input
                  id="location"
                  value={formData.location}
                  onChange={(e) => handleInputChange('location', e.target.value)}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="overallDeliverables">Overall Deliverables</Label>
                <Textarea
                  id="overallDeliverables"
                  value={formData.overallDeliverables}
                  onChange={(e) => handleInputChange('overallDeliverables', e.target.value)}
                  rows={3}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="shootStartDate">Start Date & Time</Label>
                  <Input
                    id="shootStartDate"
                    type="datetime-local"
                    value={formData.shootStartDate}
                    onChange={(e) => handleInputChange('shootStartDate', e.target.value)}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="shootEndDate">End Date & Time</Label>
                  <Input
                    id="shootEndDate"
                    type="datetime-local"
                    value={formData.shootEndDate}
                    onChange={(e) => handleInputChange('shootEndDate', e.target.value)}
                    required
                  />
                </div>
              </div>

              {/* Photographer Team */}
              <div className="space-y-2">
                <Label>Photographer Team</Label>
                <Select onValueChange={(value) => addTeamMember('photographerTeam', value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Add photographer" />
                  </SelectTrigger>
                  <SelectContent>
                    {photographers.map((photographer) => (
                      <SelectItem key={photographer.id} value={photographer.name}>
                        {photographer.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <div className="flex flex-wrap gap-2 mt-2">
                  {formData.photographerTeam.map((member) => (
                    <Badge key={member} variant="secondary" className="flex items-center gap-1">
                      {member}
                      <X 
                        className="h-3 w-3 cursor-pointer" 
                        onClick={() => removeTeamMember('photographerTeam', member)}
                      />
                    </Badge>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="photographerNotes">Photographer Notes</Label>
                <Textarea
                  id="photographerNotes"
                  value={formData.photographerNotes}
                  onChange={(e) => handleInputChange('photographerNotes', e.target.value)}
                  rows={2}
                />
              </div>

              {/* Editor Team */}
              <div className="space-y-2">
                <Label>Editor Team</Label>
                <Select onValueChange={(value) => addTeamMember('editorTeam', value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Add editor" />
                  </SelectTrigger>
                  <SelectContent>
                    {editors.map((editor) => (
                      <SelectItem key={editor.id} value={editor.name}>
                        {editor.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <div className="flex flex-wrap gap-2 mt-2">
                  {formData.editorTeam.map((member) => (
                    <Badge key={member} variant="secondary" className="flex items-center gap-1">
                      {member}
                      <X 
                        className="h-3 w-3 cursor-pointer" 
                        onClick={() => removeTeamMember('editorTeam', member)}
                      />
                    </Badge>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="editorNotes">Editor Notes</Label>
                <Textarea
                  id="editorNotes"
                  value={formData.editorNotes}
                  onChange={(e) => handleInputChange('editorNotes', e.target.value)}
                  rows={2}
                />
              </div>

              <Button type="submit" disabled={loading} className="w-full">
                {loading ? "Creating..." : "Create Shoot"}
              </Button>
            </form>
          </CardContent>
        </Card>

        {/* Orders List */}
        <Card className="shadow-sm">
          <CardHeader>
            <CardTitle>Shoots List</CardTitle>
            <CardDescription>
              Manage existing photography shoots
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {shoots.map((shoot) => (
                <div key={shoot.id} className="border border-border rounded-lg p-4 space-y-2">
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="font-medium">{shoot.id}</h4>
                      <p className="text-sm text-muted-foreground">{shoot.clientName}</p>
                    </div>
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={() => deleteShoot(shoot.id)}
                      className="text-destructive hover:text-destructive"
                    >
                                         <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-sm">
                    <div>
                      <span className="font-medium">Type:</span> {shootTypes.find(t => t.value === shoot.shootType)?.label}
                    </div>
                    <div>
                      <span className="font-medium">Location:</span> {shoot.location}
                    </div>
                  </div>
                  <div className="text-xs text-muted-foreground">
                    Created: {format(new Date(shoot.createdAt), 'MMM dd, yyyy')}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}