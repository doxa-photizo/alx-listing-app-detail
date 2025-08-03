import { PropertyProps } from "@/interfaces";
import BookingSection from "./BookingSection";
import ReviewSection from "./ReviewSection";

const PropertyDetail: React.FC<{ property: PropertyProps }> = ({ property }) => {
  return (
    <div className="container mx-auto px-4 py-8 max-w-7xl">
      {/* Property Header */}
      <div className="mb-6">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">{property.name}</h1>
        <div className="flex items-center space-x-4">
          <div className="flex items-center">
            <svg className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
            <span className="ml-1 text-gray-700">
              {property.rating} <span className="text-gray-500">(50 reviews)</span>
            </span>
          </div>
          <span className="text-gray-500">·</span>
          <span className="text-gray-700">
            {property.address.city}, {property.address.state}, {property.address.country}
          </span>
        </div>
      </div>

      {/* Image Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        <div className="md:col-span-2 row-span-2">
          <img 
            src={property.image || "https://placehold.co/800x600"} 
            alt={`Main view of ${property.name}`}
            className="w-full h-full object-cover rounded-lg"
          />
        </div>
        <div className="grid grid-cols-2 md:col-span-2 gap-4">
          {[1, 2, 3, 4].map((i) => (
            <img
              key={i}
              src={property.image || "https://placehold.co/400x300"} 
              alt={`View ${i} of ${property.name}`}
              className="w-full h-48 object-cover rounded-lg"
            />
          ))}
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Main Content */}
        <div className="lg:w-2/3">
          {/* Property Info */}
          <div className="border-b border-gray-200 pb-8 mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">About this property</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-6">
              <div>
                <h3 className="text-sm font-medium text-gray-500">Bedrooms</h3>
                <p className="text-lg font-semibold">{property.offers.bed}</p>
              </div>
              <div>
                <h3 className="text-sm font-medium text-gray-500">Bathrooms</h3>
                <p className="text-lg font-semibold">{property.offers.shower}</p>
              </div>
              <div>
                <h3 className="text-sm font-medium text-gray-500">Guests</h3>
                <p className="text-lg font-semibold">{property.offers.occupants}</p>
              </div>
            </div>
            {property.description && (
              <p className="text-gray-700 leading-relaxed">{property.description}</p>
            )}
          </div>

          {/* Amenities */}
          <div className="border-b border-gray-200 pb-8 mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">What this place offers</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {property.category.map((amenity, index) => (
     <div key={index} className="flex items-center space-x-2">
                  <div className="w-5 h-5 bg-green-100 rounded-full flex items-center justify-center">
                    <svg className="w-3 h-3 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <span className="text-gray-700">{amenity}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Reviews */}
          {property.reviews && <ReviewSection reviews={property.reviews} />}
        </div>

        {/* Booking Section */}
        <div className="lg:w-1/3 lg:pl-4">
          <BookingSection price={property.price} discount={property.discount} />
        </div>
      </div>
    </div>
  );
};

export default PropertyDetail;
