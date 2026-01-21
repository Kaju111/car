import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ChevronLeft,
  ChevronRight,
  Fuel,
  Settings,
  Gauge,
  User,
  Shield,
  MessageCircle,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import { cars } from "@/data/cars";

const CarDetails = () => {
  // Static data - using first car for all cards as requested
  const car = cars[0];
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  // Create array of thumbnail images (same image for demo)
  const thumbnails = [
    car.image,
    car.image,
    car.image,
    car.image,
    car.image,
    car.image,
  ];

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % thumbnails.length);
  };

  const prevImage = () => {
    setCurrentImageIndex(
      (prev) => (prev - 1 + thumbnails.length) % thumbnails.length,
    );
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="container mx-auto px-4 py-8">
        {/* Back Link */}
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-muted-foreground hover:text-gold mb-6 transition-colors"
        >
          <ChevronLeft className="w-4 h-4" />
          Back to listings
        </Link>

        <div className="grid lg:grid-cols-[1fr,400px] gap-8">
          {/* Left - Image Gallery */}
          <div className="space-y-4">
            {/* Main Image */}
            <div className="relative aspect-[16/10] bg-secondary rounded-xl overflow-hidden">
              <img
                src={thumbnails[currentImageIndex]}
                alt={car.name}
                className="w-full h-full object-cover"
              />

              {/* Navigation Arrows */}
              <button
                onClick={prevImage}
                className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-background/50 flex items-center justify-center text-foreground hover:bg-background/80 transition-colors"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              <button
                onClick={nextImage}
                className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-background/50 flex items-center justify-center text-foreground hover:bg-background/80 transition-colors"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </div>

            {/* Thumbnails */}
            <div className="flex gap-3 overflow-x-auto pb-2">
              {thumbnails.map((thumb, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentImageIndex(index)}
                  className={`flex-shrink-0 w-24 h-20 rounded-lg overflow-hidden border-2 transition-colors ${
                    currentImageIndex === index
                      ? "border-gold"
                      : "border-transparent"
                  }`}
                >
                  <img
                    src={thumb}
                    alt={`${car.name} view ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Right - Car Details */}
          <div className="space-y-6">
            {/* Title and Price */}
            <div>
              <h1 className="text-2xl font-bold text-foreground mb-2">
                {car.name}
              </h1>
              <p className="text-sm text-muted-foreground uppercase">Price</p>
              <p className="text-2xl font-bold text-gold">{car.price}</p>
            </div>

            <div className="h-px bg-border" />

            {/* Info Card */}
            <div className="card-gold-border bg-card p-4 space-y-4">
              {/* Fuel & Transmission */}
              <div className="flex gap-4">
                <div className="flex items-center gap-2 bg-secondary rounded-full px-4 py-2">
                  <div className="w-8 h-8 rounded-full bg-gold flex items-center justify-center">
                    <Fuel className="w-4 h-4 text-background" />
                  </div>
                  <span className="font-semibold text-foreground">
                    {car.fuelType}
                  </span>
                </div>
                <div className="flex items-center gap-2 bg-secondary rounded-full px-4 py-2">
                  <div className="w-8 h-8 rounded-full bg-gold flex items-center justify-center">
                    <Settings className="w-4 h-4 text-background" />
                  </div>
                  <span className="font-semibold text-foreground">
                    {car.transmission}
                  </span>
                </div>
              </div>

              {/* Stats */}
              <div className="bg-secondary rounded-xl p-4">
                <div className="grid grid-cols-3 gap-4">
                  <div className="info-badge">
                    <Gauge className="w-6 h-6 text-muted-foreground" />
                    <p className="text-xs text-muted-foreground">Kilometers</p>
                    <p className="font-bold text-foreground">
                      {car.kilometers.toLocaleString()}
                    </p>
                  </div>
                  <div className="info-badge">
                    <User className="w-6 h-6 text-muted-foreground" />
                    <p className="text-xs text-muted-foreground">Owners</p>
                    <p className="font-bold text-foreground">{car.owners}</p>
                  </div>
                  <div className="info-badge">
                    <Shield className="w-6 h-6 text-muted-foreground" />
                    <p className="text-xs text-muted-foreground">Insurance</p>
                    <p className="font-bold text-foreground">{car.insurance}</p>
                  </div>
                </div>
              </div>

              {/* Years */}
              <div className="flex justify-between text-sm">
                <div>
                  <p className="text-muted-foreground">Manufacturing Year:</p>
                  <p className="text-lg font-bold text-foreground">
                    {car.manufacturingYear}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-muted-foreground">Registration Year:</p>
                  <p className="text-lg font-bold text-foreground">
                    {car.registrationYear}
                  </p>
                </div>
              </div>

              {/* Enquire Button */}
              <button className="w-full flex items-center justify-center gap-2 bg-secondary hover:bg-muted rounded-full py-3 font-semibold text-foreground transition-colors">
                <MessageCircle className="w-5 h-5" />
                Enquire Now
              </button>
            </div>
          </div>
        </div>

        {/* Dive Deep Section */}
        <section className="mt-12 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="text-2xl font-bold text-foreground">Dive Deep</h2>
              <p className="text-muted-foreground">
                A Short Video and 360 degree view.
              </p>
            </div>
            <div className="flex gap-3">
              <span className="btn-outline-gold">PRE-INSPECTED</span>
              <span className="btn-outline-gold">PAN INDIA DELIVERY</span>
            </div>
          </div>

          <div className="grid lg:grid-cols-[400px,1fr] gap-6">
            {/* Video Placeholder */}
            <div className="aspect-[4/5] bg-secondary rounded-xl overflow-hidden relative">
              <img
                src={car.image}
                alt="Video thumbnail"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-16 h-16 bg-red-600 rounded-full flex items-center justify-center cursor-pointer hover:scale-110 transition-transform">
                  <svg
                    viewBox="0 0 24 24"
                    className="w-8 h-8 text-white"
                    fill="currentColor"
                  >
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </div>
              </div>
              <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                <p className="text-xs font-semibold text-foreground bg-background/80 px-2 py-1 rounded">
                  {car.name} {car.year}
                </p>
              </div>
            </div>

            {/* Features */}
            <div className="card-gold-border bg-card p-6">
              <h3 className="text-xl font-bold italic text-foreground mb-4">
                Features
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {car.features}
              </p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default CarDetails;
