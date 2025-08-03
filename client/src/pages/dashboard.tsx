import { useQuery } from "@tanstack/react-query";
import { Plant, Task, Article } from "@shared/schema";
import { Leaf, Heart, Droplets, Flame, Thermometer, ArrowRight, Camera, Plus } from "lucide-react";
import StatsCard from "@/components/dashboard/stats-card";
import PlantCard from "@/components/plant/plant-card";
import TaskItem from "@/components/dashboard/task-item";
import CareTip from "@/components/dashboard/care-tip";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Link } from "wouter";
import { useState } from "react";
import AddPlantDialog from "@/components/plant/add-plant-dialog";

export default function Dashboard() {
  const [showAddPlant, setShowAddPlant] = useState(false);

  const { data: plants, isLoading: plantsLoading } = useQuery<Plant[]>({
    queryKey: ["/api/plants"],
  });

  const { data: tasks, isLoading: tasksLoading } = useQuery<Task[]>({
    queryKey: ["/api/tasks"],
  });

  const { data: articles, isLoading: articlesLoading } = useQuery<Article[]>({
    queryKey: ["/api/articles"],
  });

  const { data: stats } = useQuery({
    queryKey: ["/api/dashboard/stats"],
  });

  const pendingTasks = tasks?.filter(task => !task.completed) || [];
  const recentArticles = articles?.slice(0, 3) || [];

  if (plantsLoading) {
    return (
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <Skeleton className="h-8 w-64 mb-2" />
          <Skeleton className="h-5 w-96" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[...Array(4)].map((_, i) => (
            <Skeleton key={i} className="h-32" />
          ))}
        </div>
      </main>
    );
  }

  const displayPlants = plants?.slice(0, 4) || [];

  return (
    <>
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">
            Good morning, Sarah! 🌱
          </h2>
          <p className="text-gray-600">
            You have <span className="text-plant-green font-semibold">{stats?.totalPlants || 0} plants</span> in your care.{" "}
            {stats?.needWater > 0 && (
              <span className="text-amber-600 font-medium">{stats.needWater} need watering today</span>
            )}
          </p>
        </div>

        {/* Quick Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatsCard
            title="Total Plants"
            value={stats?.totalPlants || 0}
            icon={Leaf}
            bgColor="bg-plant-green"
          />
          <StatsCard
            title="Healthy Plants"
            value={stats?.healthyPlants || 0}
            icon={Heart}
            bgColor="bg-lime-green"
          />
          <StatsCard
            title="Need Water"
            value={stats?.needWater || 0}
            icon={Droplets}
            bgColor="bg-amber-500"
            textColor="text-amber-600"
          />
          <StatsCard
            title="Care Streak"
            value={stats?.careStreak || "0 days"}
            icon={Flame}
            bgColor="bg-orange-500"
          />
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Plant Collection */}
          <div className="lg:col-span-2">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-semibold text-gray-900">Your Plants</h3>
              <div className="flex space-x-2">
                <Button size="sm" className="bg-plant-green text-white">All</Button>
                <Button size="sm" variant="ghost" className="text-gray-600 hover:bg-gray-100">Need Care</Button>
                <Button size="sm" variant="ghost" className="text-gray-600 hover:bg-gray-100">Healthy</Button>
              </div>
            </div>

            {displayPlants.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {displayPlants.map((plant) => (
                  <PlantCard key={plant.id} plant={plant} />
                ))}
              </div>
            ) : (
              <Card className="bg-white border border-gray-100">
                <CardContent className="p-8 text-center">
                  <Leaf className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                  <h4 className="text-lg font-medium text-gray-900 mb-2">No plants yet</h4>
                  <p className="text-gray-600 mb-4">Start your plant collection by adding your first plant!</p>
                  <Button onClick={() => setShowAddPlant(true)} className="bg-plant-green hover:bg-forest-green">
                    <Plus className="w-4 h-4 mr-2" />
                    Add Your First Plant
                  </Button>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Today's Tasks */}
            <Card className="bg-white border border-gray-100">
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Today's Tasks</h3>
                {tasksLoading ? (
                  <div className="space-y-3">
                    {[...Array(3)].map((_, i) => (
                      <Skeleton key={i} className="h-16" />
                    ))}
                  </div>
                ) : pendingTasks.length > 0 ? (
                  <div className="space-y-3">
                    {pendingTasks.slice(0, 3).map((task) => {
                      let icon, bgColor, iconColor;
                      switch (task.type) {
                        case "water":
                          icon = <Droplets className="w-4 h-4" />;
                          bgColor = "bg-amber-50";
                          iconColor = "text-amber-500";
                          break;
                        case "prune":
                          icon = <Leaf className="w-4 h-4" />;
                          bgColor = "bg-lime-50";
                          iconColor = "text-lime-600";
                          break;
                        default:
                          icon = <Thermometer className="w-4 h-4" />;
                          bgColor = "bg-blue-50";
                          iconColor = "text-blue-600";
                      }
                      return (
                        <TaskItem
                          key={task.id}
                          task={task}
                          icon={icon}
                          bgColor={bgColor}
                          iconColor={iconColor}
                        />
                      );
                    })}
                  </div>
                ) : (
                  <p className="text-gray-500 text-sm">No pending tasks</p>
                )}
              </CardContent>
            </Card>

            {/* Plant Care Tips */}
            <CareTip />

            {/* Weather Widget */}
            <Card className="bg-white border border-gray-100">
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Indoor Climate</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <Thermometer className="text-orange-500 w-4 h-4" />
                      <span className="text-sm text-gray-600">Temperature</span>
                    </div>
                    <span className="font-medium text-gray-900">72°F</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <Droplets className="text-blue-500 w-4 h-4" />
                      <span className="text-sm text-gray-600">Humidity</span>
                    </div>
                    <span className="font-medium text-gray-900">45%</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <div className="w-4 h-4 bg-yellow-500 rounded-full"></div>
                      <span className="text-sm text-gray-600">Light Level</span>
                    </div>
                    <span className="font-medium text-gray-900">Bright</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Plant Care Articles Section */}
        <div className="mt-12">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-semibold text-gray-900">Latest Care Articles</h3>
            <Link href="/articles">
              <Button variant="ghost" className="text-plant-green text-sm font-medium hover:text-forest-green p-0">
                View all articles <ArrowRight className="w-4 h-4 ml-1" />
              </Button>
            </Link>
          </div>

          {articlesLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(3)].map((_, i) => (
                <Skeleton key={i} className="h-64" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {recentArticles.map((article) => (
                <Card key={article.id} className="bg-white border border-gray-100 overflow-hidden hover:shadow-md transition-shadow">
                  <img 
                    src={article.imageUrl} 
                    alt={article.title} 
                    className="w-full h-40 object-cover"
                  />
                  <CardContent className="p-4">
                    <h4 className="font-semibold text-gray-900 mb-2">{article.title}</h4>
                    <p className="text-sm text-gray-600 mb-3">{article.excerpt}</p>
                    <div className="flex items-center justify-between text-xs text-gray-500">
                      <span>{article.readTime} min read</span>
                      <span>{new Date(article.createdAt).toLocaleDateString()}</span>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>

        {/* Plant Identification Guide Section */}
        <div className="mt-12">
          <div className="bg-gradient-to-r from-plant-green to-lime-green rounded-xl p-8 text-white">
            <div className="flex flex-col md:flex-row items-center justify-between">
              <div className="mb-6 md:mb-0">
                <h3 className="text-2xl font-bold mb-2">Need Help Identifying Your Plant?</h3>
                <p className="text-green-100 mb-4">
                  Upload a photo and our AI will help you identify your plant and provide specific care instructions.
                </p>
                <Button className="bg-white text-plant-green hover:bg-gray-50">
                  <Camera className="w-4 h-4 mr-2" />
                  Identify Plant
                </Button>
              </div>
              <div className="hidden md:block">
                <img 
                  src="https://images.unsplash.com/photo-1555181126-cf46a03827c0?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200" 
                  alt="Plant identification with smartphone" 
                  className="rounded-lg shadow-lg w-48 h-32 object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Floating Action Button */}
      <div className="fixed bottom-6 right-6">
        <Button
          size="lg"
          className="bg-plant-green text-white w-14 h-14 rounded-full shadow-lg hover:bg-forest-green"
          onClick={() => setShowAddPlant(true)}
        >
          <Plus className="w-6 h-6" />
        </Button>
      </div>

      <AddPlantDialog open={showAddPlant} onOpenChange={setShowAddPlant} />
    </>
  );
}
