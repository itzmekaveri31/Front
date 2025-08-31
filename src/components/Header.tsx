import { Button } from "@/components/ui/button";

const Header = () => {
  return (
    <header className="w-full bg-background">
      <div className="container mx-auto px-4 lg:px-8">
        <nav className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center">
            <div className="w-8 h-8 rounded-full bg-dark-slate flex items-center justify-center mr-3">
              <span className="text-white font-bold text-xs">●</span>
            </div>
            <div className="text-xs">
              <div className="font-semibold">LAYOUT BY INTERACTIONS</div>
              <div className="text-muted-foreground">INSPIRING WEBSITE • 2021.10</div>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-6 text-xs">
            <a href="#" className="text-foreground hover:text-coral">FURNITURE</a>
            <a href="#" className="text-foreground hover:text-coral">COMPANY</a>
            <a href="#" className="text-foreground hover:text-coral">MULTI-ROOM</a>
            <a href="#" className="text-foreground hover:text-coral">MATERIALS</a>
            <a href="#" className="text-foreground hover:text-coral">REVIEWS</a>
            <a href="#" className="text-foreground hover:text-coral">DEALERS</a>
            <a href="#" className="text-foreground hover:text-coral">SAMPLE REQUEST</a>
            <a href="#" className="text-foreground hover:text-coral">ONLINE SHOP</a>
            <a href="#" className="text-foreground hover:text-coral">POLICIES</a>
          </div>

          {/* Right side */}
          <Button variant="coral" size="sm" className="text-xs px-6">
            ORDER
          </Button>
        </nav>
        
        {/* Second row */}
        <div className="flex items-center justify-between py-4 border-t border-border text-xs">
          <span className="font-medium">CATALOG</span>
          
          <div className="flex items-center space-x-8">
            <div className="flex items-center space-x-4">
              <span>8 FROM 480</span>
              <span>SHIPPING-FREE</span>
              <span>FROM 69 $</span>
              <span>ORDER 50</span>
              <span>PHONE 8 10</span>
              <span>REVIEWS</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;