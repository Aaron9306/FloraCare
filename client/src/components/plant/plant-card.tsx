import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Droplets, Ban } from "lucide-react";
import { Plant } from "@shared/schema";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

interface PlantCardProps {
  plant: Plant;
}

export default function PlantCard({ plant }: PlantCardProps) {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const waterPlantMutation = useMutation({
    mutationFn: () => apiRequest("POST", `/api/plants/${plant.id}/water`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/plants"] });
      queryClient.invalidateQueries({ queryKey: ["/api/dashboard/stats"] });
      toast({
        title: "Plant watered!",
        description: `${plant.name} has been watered successfully.`,
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to water plant. Please try again.",
        variant: "destructive",
      });
    },
  });

  const getStatusInfo = () => {
    switch (plant.status) {
      case "healthy":
        return {
          color: "bg-plant-green",
          text: "Healthy",
          dotColor: "bg-plant-green"
        };
      case "needs_water":
        return {
          color: "bg-amber-500",
          text: "Needs Water",
          dotColor: "bg-amber-500"
        };
      case "overwatered":
        return {
          color: "bg-red-500",
          text: "Overwatered",
          dotColor: "bg-red-500"
        };
      default:
        return {
          color: "bg-gray-500",
          text: "Unknown",
          dotColor: "bg-gray-500"
        };
    }
  };

  const getNextWaterText = () => {
    if (!plant.lastWatered) return "Never watered";
    
    const lastWatered = new Date(plant.lastWatered);
    const nextWater = new Date(lastWatered.getTime() + plant.wateringFrequency * 24 * 60 * 60 * 1000);
    const now = new Date();
    const diffTime = nextWater.getTime() - now.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays < 0) {
      return "Overdue";
    } else if (diffDays === 0) {
      return "Today";
    } else if (diffDays === 1) {
      return "Tomorrow";
    } else if (diffDays <= 7) {
      return `${diffDays} days`;
    } else {
      return `${Math.floor(diffDays / 7)} week${Math.floor(diffDays / 7) !== 1 ? 's' : ''}`;
    }
  };

  const statusInfo = getStatusInfo();
  const canWater = plant.status !== "overwatered";

  return (
    <Card className="bg-white border border-gray-100 overflow-hidden hover:shadow-md transition-shadow">
      <img 
        src={plant.imageUrl} 
        alt={plant.name} 
        className="w-full h-48 object-cover"
      />
      <CardContent className="p-4">
        <div className="flex items-center justify-between mb-2">
          <h4 className="font-semibold text-gray-900">{plant.name}</h4>
          <div className="flex items-center space-x-1">
            <div className={`w-2 h-2 ${statusInfo.dotColor} rounded-full`}></div>
            <span className="text-xs text-gray-600">{statusInfo.text}</span>
          </div>
        </div>
        <p className="text-sm text-gray-600 mb-3">{plant.species}</p>
        
        {/* Moisture Level */}
        <div className="mb-3">
          <div className="flex items-center justify-between text-sm mb-1">
            <span className="text-gray-600">Moisture Level</span>
            <span className="text-gray-900 font-medium">{plant.moistureLevel}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div 
              className={`${statusInfo.color} h-2 rounded-full`} 
              style={{ width: `${plant.moistureLevel}%` }}
            ></div>
          </div>
        </div>

        <div className="flex items-center justify-between text-sm text-gray-600">
          <span>Next water: <span className={plant.status === "needs_water" ? "text-amber-600 font-medium" : plant.status === "overwatered" ? "text-red-600 font-medium" : ""}>{getNextWaterText()}</span></span>
          <Button
            variant="ghost"
            size="sm"
            className={canWater ? "text-plant-green hover:text-forest-green font-medium p-0" : "text-gray-400 cursor-not-allowed font-medium p-0"}
            onClick={() => canWater && waterPlantMutation.mutate()}
            disabled={!canWater || waterPlantMutation.isPending}
          >
            {canWater ? (
              <>
                <Droplets className="w-4 h-4 mr-1" />
                Water now
              </>
            ) : (
              <>
                <Ban className="w-4 h-4 mr-1" />
                Don't water
              </>
            )}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
