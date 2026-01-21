import { Link } from "react-router-dom";

const CarCard = ({ car }) => {
  return (
    <Link
      to="/car-details"
      className="card-gold-border bg-card overflow-hidden block animate-fade-in  shadow-[0_0_10px_rgba(249,115,22,0.45)]
    hover:shadow-[0_0_28px_rgba(249,115,22,0.65)]"
      style={{ animationDelay: `${car.id * 50}ms` }}
    >
      <div className="aspect-[4/3] overflow-hidden bg-secondary">
        <img
          src={car.image}
          alt={car.name}
          className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
        />
      </div>

      <div className="p-4 space-y-4">
        <h3 className="text-lg font-bold text-foreground leading-tight min-h-[48px]">
          {car.name}
        </h3>

        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs text-muted-foreground">Price</p>
            <p
              className={`text-lg font-bold ${car.isSold ? "text-gold" : "text-gold"}`}
            >
              {car.price}
            </p>
          </div>
          <div className="text-right">
            <p className="text-xs text-muted-foreground">Year</p>
            <p className="text-lg font-bold text-foreground">{car.year}</p>
          </div>
        </div>

        <div className="flex items-end justify-between">
          <div>
            <p className="text-xs text-muted-foreground">Kilometers</p>
            <p className="text-base font-semibold text-foreground">
              {car.kilometers.toLocaleString()}
            </p>
          </div>
          <button className="btn-gold text-sm">MORE DETAILS</button>
        </div>
      </div>
    </Link>
  );
};

export default CarCard;
