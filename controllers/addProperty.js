import Property from "../models/property.model.js";

export const createProperty = async (req, res) => {
  try {
    const { title, location, pricePerNight, amenities } = req.body;

    if (!title || !location || !pricePerNight) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const newProperty = await Property.create({
      title,
      location,
      pricePerNight,
      amenities,
      ownerId: req.user._id 
    });

    res.status(201).json({
      message: "Property created successfully",
      property: newProperty
    });

  } catch (error) {
    res.status(500).json({
      message: "Failed to create property",
      error: error.message
    });
  }
};
