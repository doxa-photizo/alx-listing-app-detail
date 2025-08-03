import { useState } from "react";

const BookingSection: React.FC<{ price: number; discount?: string }> = ({ price, discount }) => {
  const [checkInDate, setCheckInDate] = useState("");
  const [checkOutDate, setCheckOutDate] = useState("");
  const [totalCost, setTotalCost] = useState(0);

  const handleDateChange = () => {
    const checkIn = new Date(checkInDate);
    const checkOut = new Date(checkOutDate);
    const nights = Math.ceil((checkOut.getTime() - checkIn.getTime()) / (1000 * 3600 * 24));
    const baseCost = nights > 0 ? nights * price : 0;
    const discountAmount = discount ? (baseCost * parseInt(discount) / 100) : 0;
    setTotalCost(baseCost - discountAmount);
  };

  return (
    <div className="bg-white p-6 shadow-md rounded-lg">
      <h3 className="text-xl font-semibold">${price}/night</h3>
      <div className="mt-4">
        <label>Check-in</label>
        <input type="date" className="border p-2 w-full mt-2" onChange={(e) => { setCheckInDate(e.target.value); handleDateChange(); }} />
      </div>
      <div className="mt-4">
        <label>Check-out</label>
        <input type="date" className="border p-2 w-full mt-2" onChange={(e) => { setCheckOutDate(e.target.value); handleDateChange(); }} />
      </div>

      {/* Total payment */}
      <div className="mt-4">
        <p>Total payment: <strong>${totalCost}</strong></p>
      </div>

      {/* Reserve button */}
      <button className="mt-4 bg-green-500 text-white py-2 px-4 rounded-md">Reserve now</button>
    </div>
  );
};

export default BookingSection;
