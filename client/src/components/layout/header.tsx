import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Plus, Sprout, Menu } from "lucide-react";
import { useState } from "react";
import AddPlantDialog from "@/components/plant/add-plant-dialog";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet";

export default function Header() {
  const [location] = useLocation();
  const [showAddPlant, setShowAddPlant] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { path: "/", label: "Dashboard" },
    { path: "/plants", label: "My Plants" },
    { path: "/care-guide", label: "Care Guide" },
    { path: "/articles", label: "Articles" },
  ];

  const NavContent = ({ mobile = false }) => (
    <nav className={mobile ? "flex flex-col space-y-4" : "hidden md:flex space-x-8"}>
      {navItems.map((item) => (
        <Link key={item.path} href={item.path}>
          <span 
            className={`${
              location === item.path
                ? "text-plant-green font-medium border-b-2 border-plant-green pb-1"
                : "text-gray-600 hover:text-plant-green transition-colors"
            } ${mobile ? "block py-2" : ""}`}
            onClick={() => mobile && setMobileMenuOpen(false)}
          >
            {item.label}
          </span>
        </Link>
      ))}
    </nav>
  );

  return (
    <>
      <header className="bg-white shadow-sm border-b border-gray-100 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link href="/">
              <div className="flex items-center space-x-2 cursor-pointer">
                <Sprout className="text-plant-green text-2xl" />
                <h1 className="text-xl font-bold text-gray-900">Plant Life</h1>
              </div>
            </Link>
            
            <NavContent />

            <div className="flex items-center space-x-4">
              <Button 
                onClick={() => setShowAddPlant(true)}
                className="bg-plant-green text-white hover:bg-forest-green"
              >
                <Plus className="w-4 h-4 mr-2" />
                Add Plant
              </Button>
              
              {/* Mobile menu trigger */}
              <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
                <SheetTrigger asChild>
                  <Button variant="ghost" size="icon" className="md:hidden">
                    <Menu className="h-5 w-5" />
                  </Button>
                </SheetTrigger>
                <SheetContent side="right" className="w-[300px] sm:w-[400px]">
                  <div className="flex flex-col space-y-4 mt-8">
                    <NavContent mobile />
                  </div>
                </SheetContent>
              </Sheet>
              
              <div className="w-8 h-8 bg-gray-300 rounded-full hidden md:block"></div>
            </div>
          </div>
        </div>
      </header>

      <AddPlantDialog open={showAddPlant} onOpenChange={setShowAddPlant} />
    </>
  );
}
