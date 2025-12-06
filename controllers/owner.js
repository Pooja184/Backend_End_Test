import Booking from "../models/booking.model.js";
import Property from "../models/property.model.js";

export const createBooking = async (req, res) => {
  try {
    const { propertyId, startDate, endDate } = req.body;

    if (!propertyId || !startDate || !endDate) {
      return res.status(400).json({ message: "All fields are required" });
    }

    
    const property = await Property.findById(propertyId);
    if (!property) {
      return res.status(404).json({ message: "Property not found" });
    }
    
    const start = new Date(startDate);
    const end = new Date(endDate);

    const nights = Math.ceil(
      (end - start) / (1000 * 60 * 60 * 24)
    );

    if (nights <= 0) {
      return res.status(400).json({ message: "Invalid booking dates" });
    }


    const totalPrice = nights * property.pricePerNight;

  
    const booking = await Booking.create({
      propertyId,
      userId: req.user._id,  
      startDate,
      endDate,
      totalPrice,
      status: "booked"
    });

    res.status(201).json({
      message: "Property booked successfully",
      nights,
      totalPrice,
      booking
    });

  } catch (error) {
    res.status(500).json({
      message: "Booking failed",
      error: error.message
    });
  }
};
