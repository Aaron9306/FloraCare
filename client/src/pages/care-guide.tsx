import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Droplets, Sun, Thermometer, Scissors, Bug, Leaf, ArrowRight, Camera } from "lucide-react";

export default function CareGuide() {
  const careTopics = [
    {
      icon: Droplets,
      title: "Watering Guide",
      description: "Learn the proper watering techniques for different plant types and how to avoid overwatering.",
      tips: [
        "Check soil moisture with your finger before watering",
        "Water thoroughly until it drains from the bottom",
        "Most plants prefer to dry out slightly between waterings",
        "Reduce watering frequency in winter months"
      ]
    },
    {
      icon: Sun,
      title: "Light Requirements",
      description: "Understanding light needs and how to position your plants for optimal growth.",
      tips: [
        "Bright indirect light is ideal for most houseplants",
        "Rotate plants weekly for even growth",
        "Use grow lights during winter if needed",
        "Watch for signs of too much or too little light"
      ]
    },
    {
      icon: Thermometer,
      title: "Temperature & Humidity",
      description: "Maintaining the right environment for healthy plant growth.",
      tips: [
        "Most houseplants prefer 65-75°F (18-24°C)",
        "Avoid placing plants near heating/cooling vents",
        "Increase humidity with pebble trays or humidifiers",
        "Group plants together to create humid microclimates"
      ]
    },
    {
      icon: Scissors,
      title: "Pruning & Maintenance",
      description: "How to keep your plants healthy through proper pruning and maintenance.",
      tips: [
        "Remove dead, yellowing, or damaged leaves promptly",
        "Prune during growing season for best results",
        "Use clean, sharp tools to prevent disease",
        "Pinch growing tips to encourage bushier growth"
      ]
    },
    {
      icon: Bug,
      title: "Pest Management",
      description: "Identifying and treating common houseplant pests naturally.",
      tips: [
        "Inspect plants regularly for early pest detection",
        "Isolate infected plants immediately",
        "Use neem oil or insecticidal soap for treatment",
        "Improve air circulation to prevent infestations"
      ]
    },
    {
      icon: Leaf,
      title: "Fertilizing",
      description: "Feeding your plants the right nutrients at the right time.",
      tips: [
        "Fertilize during growing season (spring/summer)",
        "Use diluted liquid fertilizer every 2-4 weeks",
        "Reduce or stop fertilizing in winter",
        "Look for signs of over-fertilization (salt buildup)"
      ]
    }
  ];

  const commonProblems = [
    {
      problem: "Yellow Leaves",
      causes: ["Overwatering", "Natural aging", "Nutrient deficiency"],
      solutions: ["Check soil moisture", "Remove affected leaves", "Adjust watering schedule"]
    },
    {
      problem: "Brown Leaf Tips",
      causes: ["Low humidity", "Fluoride in water", "Over-fertilization"],
      solutions: ["Increase humidity", "Use filtered water", "Reduce fertilizer"]
    },
    {
      problem: "Wilting",
      causes: ["Underwatering", "Root rot", "Heat stress"],
      solutions: ["Check soil moisture", "Inspect roots", "Move to cooler location"]
    },
    {
      problem: "Slow Growth",
      causes: ["Insufficient light", "Poor nutrition", "Root bound"],
      solutions: ["Move to brighter location", "Fertilize appropriately", "Consider repotting"]
    }
  ];

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Plant Care Guide</h1>
        <p className="text-gray-600">Everything you need to know to keep your plants thriving</p>
      </div>

      {/* Plant Identification Section */}
      <div className="mb-12">
        <Card className="bg-gradient-to-r from-plant-green to-lime-green text-white overflow-hidden">
          <CardContent className="p-8">
            <div className="flex flex-col md:flex-row items-center justify-between">
              <div className="mb-6 md:mb-0 md:mr-8">
                <h2 className="text-2xl font-bold mb-2">Plant Identification Tool</h2>
                <p className="text-green-100 mb-4">
                  Not sure what type of plant you have? Upload a photo and get instant identification with personalized care instructions.
                </p>
                <Button className="bg-white text-plant-green hover:bg-gray-50">
                  <Camera className="w-4 h-4 mr-2" />
                  Identify My Plant
                </Button>
              </div>
              <div className="hidden md:block">
                <img 
                  src="https://images.unsplash.com/photo-1555181126-cf46a03827c0?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200" 
                  alt="Plant identification" 
                  className="rounded-lg shadow-lg w-64 h-40 object-cover"
                />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Care Topics */}
      <div className="mb-12">
        <h2 className="text-2xl font-semibold text-gray-900 mb-6">Essential Care Topics</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {careTopics.map((topic, index) => (
            <Card key={index} className="bg-white border border-gray-100 hover:shadow-md transition-shadow">
              <CardHeader>
                <div className="flex items-center space-x-3 mb-2">
                  <div className="w-10 h-10 bg-plant-green bg-opacity-10 rounded-lg flex items-center justify-center">
                    <topic.icon className="w-5 h-5 text-plant-green" />
                  </div>
                  <CardTitle className="text-lg">{topic.title}</CardTitle>
                </div>
                <p className="text-sm text-gray-600">{topic.description}</p>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {topic.tips.map((tip, tipIndex) => (
                    <li key={tipIndex} className="text-sm text-gray-700 flex items-start">
                      <span className="w-1.5 h-1.5 bg-plant-green rounded-full mt-2 mr-3 flex-shrink-0"></span>
                      {tip}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Common Problems */}
      <div className="mb-12">
        <h2 className="text-2xl font-semibold text-gray-900 mb-6">Common Plant Problems</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {commonProblems.map((item, index) => (
            <Card key={index} className="bg-white border border-gray-100">
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">{item.problem}</h3>
                
                <div className="mb-4">
                  <h4 className="text-sm font-medium text-gray-700 mb-2">Common Causes:</h4>
                  <ul className="space-y-1">
                    {item.causes.map((cause, causeIndex) => (
                      <li key={causeIndex} className="text-sm text-gray-600 flex items-center">
                        <span className="w-1 h-1 bg-amber-500 rounded-full mr-2"></span>
                        {cause}
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div>
                  <h4 className="text-sm font-medium text-gray-700 mb-2">Solutions:</h4>
                  <ul className="space-y-1">
                    {item.solutions.map((solution, solutionIndex) => (
                      <li key={solutionIndex} className="text-sm text-gray-600 flex items-center">
                        <span className="w-1 h-1 bg-plant-green rounded-full mr-2"></span>
                        {solution}
                      </li>
                    ))}
                  </ul>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Quick Reference */}
      <div>
        <h2 className="text-2xl font-semibold text-gray-900 mb-6">Quick Reference</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="bg-white border border-gray-100">
            <CardContent className="p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Watering Schedule</h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Succulents</span>
                  <span className="text-sm font-medium">Every 1-2 weeks</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Tropical plants</span>
                  <span className="text-sm font-medium">1-2 times per week</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Ferns</span>
                  <span className="text-sm font-medium">2-3 times per week</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Snake plants</span>
                  <span className="text-sm font-medium">Every 2-3 weeks</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white border border-gray-100">
            <CardContent className="p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Light Needs</h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Low light</span>
                  <span className="text-sm font-medium">North-facing window</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Medium light</span>
                  <span className="text-sm font-medium">East/West window</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Bright light</span>
                  <span className="text-sm font-medium">South-facing window</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Direct sun</span>
                  <span className="text-sm font-medium">Sunny window</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white border border-gray-100">
            <CardContent className="p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Seasonal Care</h3>
              <div className="space-y-3">
                <div>
                  <span className="text-sm font-medium text-gray-900">Spring/Summer</span>
                  <p className="text-xs text-gray-600">Active growth, regular watering & feeding</p>
                </div>
                <div>
                  <span className="text-sm font-medium text-gray-900">Fall/Winter</span>
                  <p className="text-xs text-gray-600">Reduced watering, no fertilizing</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </main>
  );
}
