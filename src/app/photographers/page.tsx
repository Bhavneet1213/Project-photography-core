// app/photographers/page.tsx
"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

interface Photographer {
  id: string;
  name: string;
  role: string;
  experience: string;
}

export default function Photographers() {
  const [photographers, setPhotographers] = useState<Photographer[]>([
    { id: "1", name: "Sarah Connor", role: "Lead Photographer", experience: "5 years" },
    { id: "2", name: "Mike Johnson", role: "Event Photographer", experience: "3 years" },
  ]);

  const [newPhotographer, setNewPhotographer] = useState({ name: "", role: "", experience: "" });

  const addPhotographer = () => {
    if (!newPhotographer.name) return;
    const newItem: Photographer = {
      id: Date.now().toString(),
      ...newPhotographer,
    };
    setPhotographers((prev) => [...prev, newItem]);
    setNewPhotographer({ name: "", role: "", experience: "" });
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Photographers</h1>
        <p className="text-muted-foreground mt-2">Manage your photography team</p>
      </div>

      <Card className="shadow-sm">
        <CardHeader className="flex flex-col sm:flex-row sm:justify-between sm:items-center">
          <div>
            <CardTitle>Photographer Management</CardTitle>
            <CardDescription>
              Manage photographer profiles, availability, and assignments
            </CardDescription>
          </div>
          <Button onClick={addPhotographer} className="mt-2 sm:mt-0">
            Add Photographer
          </Button>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {/* Form for adding photographer */}
            <div className="flex flex-col sm:flex-row gap-2">
              <input
                type="text"
                placeholder="Name"
                value={newPhotographer.name}
                onChange={(e) => setNewPhotographer({ ...newPhotographer, name: e.target.value })}
                className="border rounded-md p-2 flex-1"
              />
              <input
                type="text"
                placeholder="Role"
                value={newPhotographer.role}
                onChange={(e) => setNewPhotographer({ ...newPhotographer, role: e.target.value })}
                className="border rounded-md p-2 flex-1"
              />
              <input
                type="text"
                placeholder="Experience"
                value={newPhotographer.experience}
                onChange={(e) =>
                  setNewPhotographer({ ...newPhotographer, experience: e.target.value })
                }
                className="border rounded-md p-2 flex-1"
              />
            </div>

            {/* List of Photographers */}
            {photographers.map((photographer) => (
              <Card key={photographer.id} className="shadow-sm">
                <CardHeader>
                  <CardTitle>{photographer.name}</CardTitle>
                  <CardDescription>
                    {photographer.role} - {photographer.experience}
                  </CardDescription>
                </CardHeader>
              </Card>
            ))}

            {photographers.length === 0 && (
              <p className="text-muted-foreground">No photographers added yet.</p>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
