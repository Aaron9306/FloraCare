import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Lightbulb, ArrowRight } from "lucide-react";
import { Link } from "wouter";

export default function CareTip() {
  return (
    <Card className="bg-white border border-gray-100">
      <CardContent className="p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Today's Tip</h3>
        <div className="bg-plant-green bg-opacity-10 rounded-lg p-4 mb-4">
          <div className="flex items-start space-x-3">
            <Lightbulb className="text-plant-green mt-1" />
            <div>
              <h4 className="font-medium text-gray-900 mb-1">Winter Care</h4>
              <p className="text-sm text-gray-600">
                Most houseplants need less water during winter months. Reduce watering frequency by 25-50%.
              </p>
            </div>
          </div>
        </div>
        <Link href="/care-guide">
          <Button variant="ghost" className="text-plant-green text-sm font-medium hover:text-forest-green p-0">
            View all tips <ArrowRight className="w-4 h-4 ml-1" />
          </Button>
        </Link>
      </CardContent>
    </Card>
  );
}
