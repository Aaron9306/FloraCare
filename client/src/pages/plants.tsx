import { useQuery } from "@tanstack/react-query";
import { Plant } from "@shared/schema";
import { useState } from "react";
import PlantCard from "@/components/plant/plant-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Plus, Search, Leaf } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { Card, CardContent } from "@/components/ui/card";
import AddPlantDialog from "@/components/plant/add-plant-dialog";

export default function Plants() {
  const [showAddPlant, setShowAddPlant] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const { data: plants, isLoading } = useQuery<Plant[]>({
    queryKey: ["/api/plants"],
  });

  const filteredPlants = plants?.filter(plant => {
    const matchesSearch = plant.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         plant.species.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === "all" || plant.status === statusFilter;
    return matchesSearch && matchesStatus;
  }) || [];

  if (isLoading) {
    return (
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <Skeleton className="h-8 w-48 mb-4" />
          <div className="flex flex-col sm:flex-row gap-4 mb-6">
            <Skeleton className="h-10 flex-1" />
            <Skeleton className="h-10 w-32" />
          </div>
          <div className="flex space-x-2 mb-6">
            {[...Array(4)].map((_, i) => (
              <Skeleton key={i} className="h-8 w-20" />
            ))}
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(6)].map((_, i) => (
            <Skeleton key={i} className="h-80" />
          ))}
        </div>
      </main>
    );
  }

  return (
    <>
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <h1 className="text-3xl font-bold text-gray-900">My Plants</h1>
            <Button 
              onClick={() => setShowAddPlant(true)}
              className="bg-plant-green text-white hover:bg-forest-green"
            >
              <Plus className="w-4 h-4 mr-2" />
              Add Plant
            </Button>
          </div>

          {/* Search and Filters */}
          <div className="flex flex-col sm:flex-row gap-4 mb-6">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <Input
                placeholder="Search plants..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>

          {/* Status Filter Buttons */}
          <div className="flex space-x-2 mb-6">
            <Button
              size="sm"
              variant={statusFilter === "all" ? "default" : "ghost"}
              onClick={() => setStatusFilter("all")}
              className={statusFilter === "all" ? "bg-plant-green text-white" : "text-gray-600 hover:bg-gray-100"}
            >
              All ({plants?.length || 0})
            </Button>
            <Button
              size="sm"
              variant={statusFilter === "healthy" ? "default" : "ghost"}
              onClick={() => setStatusFilter("healthy")}
              className={statusFilter === "healthy" ? "bg-plant-green text-white" : "text-gray-600 hover:bg-gray-100"}
            >
              Healthy ({plants?.filter(p => p.status === "healthy").length || 0})
            </Button>
            <Button
              size="sm"
              variant={statusFilter === "needs_water" ? "default" : "ghost"}
              onClick={() => setStatusFilter("needs_water")}
              className={statusFilter === "needs_water" ? "bg-plant-green text-white" : "text-gray-600 hover:bg-gray-100"}
            >
              Need Water ({plants?.filter(p => p.status === "needs_water").length || 0})
            </Button>
            <Button
              size="sm"
              variant={statusFilter === "overwatered" ? "default" : "ghost"}
              onClick={() => setStatusFilter("overwatered")}
              className={statusFilter === "overwatered" ? "bg-plant-green text-white" : "text-gray-600 hover:bg-gray-100"}
            >
              Overwatered ({plants?.filter(p => p.status === "overwatered").length || 0})
            </Button>
          </div>
        </div>

        {/* Plants Grid */}
        {filteredPlants.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPlants.map((plant) => (
              <PlantCard key={plant.id} plant={plant} />
            ))}
          </div>
        ) : plants?.length === 0 ? (
          <Card className="bg-white border border-gray-100">
            <CardContent className="p-12 text-center">
              <Leaf className="w-24 h-24 text-gray-300 mx-auto mb-6" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">No plants in your collection</h3>
              <p className="text-gray-600 mb-6">Start your plant journey by adding your first plant!</p>
              <Button onClick={() => setShowAddPlant(true)} className="bg-plant-green hover:bg-forest-green">
                <Plus className="w-4 h-4 mr-2" />
                Add Your First Plant
              </Button>
            </CardContent>
          </Card>
        ) : (
          <Card className="bg-white border border-gray-100">
            <CardContent className="p-12 text-center">
              <Search className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">No plants found</h3>
              <p className="text-gray-600">Try adjusting your search or filter criteria.</p>
            </CardContent>
          </Card>
        )}
      </main>

      <AddPlantDialog open={showAddPlant} onOpenChange={setShowAddPlant} />
    </>
  );
}
