import { Button } from "@/components/ui/button";
import card1 from "@/assets/card-1.jpg";
import card2 from "@/assets/card-2.jpg";
import card3 from "@/assets/card-3.jpg";
import furniture1 from "@/assets/furniture-1.jpg";
import showcase from "@/assets/showcase.jpg";
import bedroom from "@/assets/bedroom.jpg";

const ProductGrid = () => {
  return (
    <section className="w-full py-12 bg-background">
      <div className="container mx-auto px-4 lg:px-8">
        {/* First Row - Three Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-card rounded-lg overflow-hidden shadow-sm">
            <img 
              src={card1} 
              alt="Modern business card design" 
              className="w-full h-48 object-cover"
            />
          </div>
          
          <div className="bg-card rounded-lg overflow-hidden shadow-sm">
            <img 
              src={card2} 
              alt="Black notebook and stationery" 
              className="w-full h-48 object-cover"
            />
          </div>
          
          <div className="bg-card rounded-lg overflow-hidden shadow-sm">
            <img 
              src={card3} 
              alt="Leather portfolio and notebooks" 
              className="w-full h-48 object-cover"
            />
          </div>
        </div>

        {/* Text Section */}
        <div className="grid lg:grid-cols-2 gap-8 mb-8">
          <div className="flex flex-col justify-center">
            <h2 className="text-2xl font-bold mb-4">
              DESIGN OF THE FURNITURE 
              <br />
              FOR YOUR MODERN
              <br />
              INTERIOR DESIGN
            </h2>
            <p className="text-muted-foreground text-sm mb-6">
              Our furniture collection represents modern design trends combined with functionality and comfort for your living space.
            </p>
            <div className="flex space-x-4">
              <Button variant="coral" size="sm" className="text-xs">
                DISCOVER
              </Button>
              <Button variant="outline" size="sm" className="text-xs">
                CATALOG
              </Button>
            </div>
          </div>
          
          <div className="rounded-lg overflow-hidden">
            <img 
              src={furniture1} 
              alt="Modern armchair in bedroom setting" 
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Grid Section */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          <div className="lg:col-span-2">
            <img 
              src={bedroom} 
              alt="Modern bedroom interior" 
              className="w-full h-64 object-cover rounded-lg"
            />
          </div>
          
          <div className="bg-dark-slate text-white rounded-lg p-8 flex flex-col justify-center">
            <div className="text-xs text-white/60 uppercase tracking-wider mb-4">BEDROOM</div>
            <h3 className="text-lg font-bold mb-4">Modern Design Elements</h3>
            <p className="text-white/80 text-sm mb-6">
              Contemporary furniture pieces designed for modern living spaces.
            </p>
            <Button variant="coral" size="sm" className="text-xs w-fit">
              EXPLORE
            </Button>
          </div>
        </div>

        {/* Bottom Grid */}
        <div className="grid lg:grid-cols-2 gap-8">
          <div className="bg-card rounded-lg p-8">
            <h3 className="text-xl font-bold mb-4">FURNITURE</h3>
            <p className="text-muted-foreground text-sm mb-6">
              Explore our curated collection of premium furniture pieces that combine sophisticated design with exceptional functionality for modern interiors.
            </p>
            <div className="flex items-center space-x-2 mb-6">
              <div className="w-6 h-6 bg-coral rounded-full"></div>
              <div className="w-6 h-6 bg-dark-slate rounded-full"></div>
            </div>
            <Button variant="coral" size="sm" className="text-xs">
              LEARN MORE
            </Button>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div className="rounded-lg overflow-hidden">
              <img 
                src={showcase} 
                alt="Modern product showcase" 
                className="w-full h-32 object-cover"
              />
            </div>
            <div className="bg-card rounded-lg p-4 flex flex-col justify-between">
              <div>
                <h4 className="font-semibold text-sm mb-2">Materials</h4>
                <p className="text-xs text-muted-foreground">
                  Premium quality materials and finishes
                </p>
              </div>
              <Button variant="coral" size="sm" className="text-xs mt-4 w-fit">
                MORE DETAILS
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductGrid;