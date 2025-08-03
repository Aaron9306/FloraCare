import { useQuery } from "@tanstack/react-query";
import { Article } from "@shared/schema";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, Clock, Calendar } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { useState } from "react";

export default function Articles() {
  const [searchTerm, setSearchTerm] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");

  const { data: articles, isLoading } = useQuery<Article[]>({
    queryKey: ["/api/articles"],
  });

  const filteredArticles = articles?.filter(article => {
    const matchesSearch = article.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         article.excerpt.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = categoryFilter === "all" || article.category === categoryFilter;
    return matchesSearch && matchesCategory;
  }) || [];

  const categories = ["all", "care", "design", "troubleshooting", "seasonal"];

  if (isLoading) {
    return (
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <Skeleton className="h-8 w-48 mb-4" />
          <div className="flex flex-col sm:flex-row gap-4 mb-6">
            <Skeleton className="h-10 flex-1" />
          </div>
          <div className="flex space-x-2 mb-6">
            {[...Array(5)].map((_, i) => (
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
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Plant Care Articles</h1>
        <p className="text-gray-600 mb-6">Expert tips and guides to help your plants thrive</p>

        {/* Search */}
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <Input
              placeholder="Search articles..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>

        {/* Category Filter Buttons */}
        <div className="flex flex-wrap gap-2 mb-6">
          {categories.map(category => (
            <Button
              key={category}
              size="sm"
              variant={categoryFilter === category ? "default" : "ghost"}
              onClick={() => setCategoryFilter(category)}
              className={categoryFilter === category ? "bg-plant-green text-white" : "text-gray-600 hover:bg-gray-100"}
            >
              {category.charAt(0).toUpperCase() + category.slice(1)}
              {category === "all" && ` (${articles?.length || 0})`}
              {category !== "all" && ` (${articles?.filter(a => a.category === category).length || 0})`}
            </Button>
          ))}
        </div>
      </div>

      {/* Featured Article */}
      {filteredArticles.length > 0 && (
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Featured Article</h2>
          <Card className="bg-white border border-gray-100 overflow-hidden hover:shadow-md transition-shadow">
            <div className="md:flex">
              <div className="md:w-1/3">
                <img 
                  src={filteredArticles[0].imageUrl} 
                  alt={filteredArticles[0].title} 
                  className="w-full h-48 md:h-full object-cover"
                />
              </div>
              <div className="md:w-2/3 p-6">
                <div className="flex items-center space-x-4 text-sm text-gray-500 mb-2">
                  <div className="flex items-center space-x-1">
                    <Clock className="w-4 h-4" />
                    <span>{filteredArticles[0].readTime} min read</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Calendar className="w-4 h-4" />
                    <span>{new Date(filteredArticles[0].createdAt).toLocaleDateString()}</span>
                  </div>
                  <span className="px-2 py-1 bg-plant-green bg-opacity-10 text-plant-green text-xs rounded-full">
                    {filteredArticles[0].category}
                  </span>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">{filteredArticles[0].title}</h3>
                <p className="text-gray-600 mb-4">{filteredArticles[0].excerpt}</p>
                <Button variant="outline" className="border-plant-green text-plant-green hover:bg-plant-green hover:text-white">
                  Read Article
                </Button>
              </div>
            </div>
          </Card>
        </div>
      )}

      {/* Articles Grid */}
      {filteredArticles.length > 1 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredArticles.slice(1).map((article) => (
            <Card key={article.id} className="bg-white border border-gray-100 overflow-hidden hover:shadow-md transition-shadow">
              <img 
                src={article.imageUrl} 
                alt={article.title} 
                className="w-full h-48 object-cover"
              />
              <CardContent className="p-4">
                <div className="flex items-center space-x-4 text-xs text-gray-500 mb-2">
                  <div className="flex items-center space-x-1">
                    <Clock className="w-3 h-3" />
                    <span>{article.readTime} min read</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Calendar className="w-3 h-3" />
                    <span>{new Date(article.createdAt).toLocaleDateString()}</span>
                  </div>
                </div>
                <span className="px-2 py-1 bg-plant-green bg-opacity-10 text-plant-green text-xs rounded-full">
                  {article.category}
                </span>
                <h4 className="font-semibold text-gray-900 mt-3 mb-2">{article.title}</h4>
                <p className="text-sm text-gray-600 mb-4">{article.excerpt}</p>
                <Button variant="ghost" className="text-plant-green hover:text-forest-green p-0 text-sm">
                  Read More →
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : filteredArticles.length === 0 ? (
        <Card className="bg-white border border-gray-100">
          <CardContent className="p-12 text-center">
            <Search className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No articles found</h3>
            <p className="text-gray-600">Try adjusting your search or filter criteria.</p>
          </CardContent>
        </Card>
      ) : null}

      {/* Newsletter Signup */}
      <div className="mt-12">
        <Card className="bg-gradient-to-r from-plant-green to-lime-green text-white">
          <CardContent className="p-8 text-center">
            <h3 className="text-2xl font-bold mb-2">Stay Updated with Plant Care Tips</h3>
            <p className="text-green-100 mb-6">Get weekly plant care tips and exclusive articles delivered to your inbox.</p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <Input 
                placeholder="Your email address" 
                className="bg-white text-gray-900"
              />
              <Button className="bg-white text-plant-green hover:bg-gray-50">
                Subscribe
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
