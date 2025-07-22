import { PropertyProps } from "@/interfaces";

interface CardProps {
  property: PropertyProps;
}

export default function PropertyCard({ property }: CardProps) {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden">
      <img
        src={property.image}
        alt={property.name}
        className="w-full h-48 object-cover"
      />
      <div className="p-4">
        <h3 className="text-lg font-semibold">{property.name}</h3>
        <p className="text-gray-600">${property.price} / night</p>
        <p className="text-yellow-500 font-medium">⭐ {property.rating}</p>
      </div>
    </div>
  );
}
