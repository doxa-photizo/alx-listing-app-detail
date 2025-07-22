// pages/index.tsx
import { heroBg } from "@/constants/images";
import { PROPERTYLISTINGSAMPLE } from "@/constants";
import FilterSection from "@/components/filters/FilterSection";
import { PropertyProps } from "@/interfaces";
import Image from "next/image";

export default function Home() {
  return (
    <div>
      {/* Hero Section */}
      <section
        className="h-screen bg-cover bg-center flex flex-col justify-center items-center text-white text-center px-4"
        style={{ backgroundImage: `url(${heroBg})` }}
      >
        <h1 className="text-4xl md:text-6xl font-bold mb-4">
          Find your favorite place here!
        </h1>
        <p className="text-xl md:text-2xl max-w-xl">
          The best prices for over 2 million properties worldwide.
        </p>
      </section>

      {/* Filter Section */}
      <FilterSection />

      {/* Listings Section */}
      <section className="py-10 px-4 md:px-12">
        <h2 className="text-3xl font-semibold mb-6">Top Properties</h2>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {PROPERTYLISTINGSAMPLE.map((property: PropertyProps) => (
            <div
              key={property.id}
              className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow"
            >
              <Image
                src={property.image}
                alt={property.name}
                width={400}
                height={250}
                className="w-full h-60 object-cover"
              />
              <div className="p-4">
                <h3 className="text-xl font-bold mb-1">{property.name}</h3>
                <p className="text-gray-700 mb-1">${property.price} / night</p>
                <p className="text-yellow-500">⭐ {property.rating}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
