import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { insertPlantSchema } from "@shared/schema";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { z } from "zod";

interface AddPlantDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const plantImages = [
  "https://images.unsplash.com/photo-1632207691143-643e2a9a9361?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=240",
  "https://images.unsplash.com/photo-1545239351-1141bd82e8a6?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=240",
  "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=240",
  "https://images.unsplash.com/photo-1604937455095-ef2fe4d87af7?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=240",
  "https://images.unsplash.com/photo-1463320726281-696a485928c7?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=240",
  "https://images.unsplash.com/photo-1555181126-cf46a03827c0?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=240",
];

export default function AddPlantDialog({ open, onOpenChange }: AddPlantDialogProps) {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [formData, setFormData] = useState({
    name: "",
    species: "",
    imageUrl: plantImages[0],
    moistureLevel: 50,
    wateringFrequency: 7,
    location: "",
    notes: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const addPlantMutation = useMutation({
    mutationFn: (data: z.infer<typeof insertPlantSchema>) => 
      apiRequest("POST", "/api/plants", data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/plants"] });
      queryClient.invalidateQueries({ queryKey: ["/api/dashboard/stats"] });
      toast({
        title: "Plant added!",
        description: `${formData.name} has been added to your collection.`,
      });
      onOpenChange(false);
      setFormData({
        name: "",
        species: "",
        imageUrl: plantImages[0],
        moistureLevel: 50,
        wateringFrequency: 7,
        location: "",
        notes: "",
      });
      setErrors({});
    },
    onError: (error: any) => {
      toast({
        title: "Error",
        description: "Failed to add plant. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});

    try {
      const validatedData = insertPlantSchema.parse({
        ...formData,
        notes: formData.notes || null,
      });
      addPlantMutation.mutate(validatedData);
    } catch (error) {
      if (error instanceof z.ZodError) {
        const newErrors: Record<string, string> = {};
        error.errors.forEach((err) => {
          if (err.path[0]) {
            newErrors[err.path[0] as string] = err.message;
          }
        });
        setErrors(newErrors);
      }
    }
  };

  const updateFormData = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: "" }));
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>Add New Plant</DialogTitle>
        </DialogHeader>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label htmlFor="name">Plant Name *</Label>
            <Input
              id="name"
              value={formData.name}
              onChange={(e) => updateFormData("name", e.target.value)}
              placeholder="e.g., My Fiddle Leaf Fig"
              className={errors.name ? "border-red-500" : ""}
            />
            {errors.name && <p className="text-sm text-red-500 mt-1">{errors.name}</p>}
          </div>

          <div>
            <Label htmlFor="species">Species *</Label>
            <Input
              id="species"
              value={formData.species}
              onChange={(e) => updateFormData("species", e.target.value)}
              placeholder="e.g., Ficus lyrata"
              className={errors.species ? "border-red-500" : ""}
            />
            {errors.species && <p className="text-sm text-red-500 mt-1">{errors.species}</p>}
          </div>

          <div>
            <Label htmlFor="imageUrl">Plant Image</Label>
            <Select value={formData.imageUrl} onValueChange={(value) => updateFormData("imageUrl", value)}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {plantImages.map((url, index) => (
                  <SelectItem key={url} value={url}>
                    Plant Image {index + 1}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label htmlFor="location">Location</Label>
            <Input
              id="location"
              value={formData.location}
              onChange={(e) => updateFormData("location", e.target.value)}
              placeholder="e.g., Living room, Kitchen"
            />
          </div>

          <div>
            <Label htmlFor="wateringFrequency">Watering Frequency (days)</Label>
            <Input
              id="wateringFrequency"
              type="number"
              min="1"
              max="30"
              value={formData.wateringFrequency}
              onChange={(e) => updateFormData("wateringFrequency", parseInt(e.target.value) || 7)}
            />
          </div>

          <div>
            <Label htmlFor="moistureLevel">Current Moisture Level (%)</Label>
            <Input
              id="moistureLevel"
              type="number"
              min="0"
              max="100"
              value={formData.moistureLevel}
              onChange={(e) => updateFormData("moistureLevel", parseInt(e.target.value) || 50)}
            />
          </div>

          <div>
            <Label htmlFor="notes">Notes</Label>
            <Textarea
              id="notes"
              value={formData.notes}
              onChange={(e) => updateFormData("notes", e.target.value)}
              placeholder="Additional care notes..."
              rows={3}
            />
          </div>

          <div className="flex space-x-2 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
              className="flex-1"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={addPlantMutation.isPending}
              className="flex-1 bg-plant-green hover:bg-forest-green"
            >
              {addPlantMutation.isPending ? "Adding..." : "Add Plant"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
