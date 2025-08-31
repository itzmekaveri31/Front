import { Button } from "@/components/ui/button";
import heroSofa from "@/assets/hero-sofa.jpg";

const Hero = () => {
  return (
    <section className="w-full bg-light-gray py-8">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-0">
          {/* Left Content */}
          <div className="bg-dark-slate text-white p-12 flex flex-col justify-center">
            <div className="space-y-8">
              <span className="text-xs text-white/60 uppercase tracking-wider">Furniture</span>
              
              <h1 className="text-4xl font-bold leading-tight">
                FIND FURNITURE ONLY FOR
                <br />
                SOPHISTICATED INTERIOR
                <br />
                SPACE
              </h1>
              
              <p className="text-white/80 max-w-md leading-relaxed">
                Select only the most sophisticated and modern furniture for your interior space with our premium collection.
              </p>
              
              <Button variant="coral" className="text-xs px-6">
                ORDER
              </Button>
              
              {/* Bottom section */}
              <div className="pt-12 mt-12 border-t border-white/20">
                <p className="text-xs text-white/60 uppercase tracking-wider mb-4">
                  SOPHISTICATED INTERIORS • PREMIUM FURNITURE
                </p>
                
                <div className="flex items-center space-x-6 text-xs">
                  <span className="bg-white/10 px-3 py-1 rounded">SOFA</span>
                  <span>CASE</span>
                  <span>LAMP</span>
                  <span>CHAIR</span>
                  <span>TABLE</span>
                </div>
                
                <Button variant="coral" className="text-xs px-6 mt-6">
                  VIEW COLLECTION
                </Button>
              </div>
            </div>
          </div>

          {/* Right Image */}
          <div className="relative h-[600px]">
            <img
              src={heroSofa}
              alt="Modern gray sectional sofa with coral pillows"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;