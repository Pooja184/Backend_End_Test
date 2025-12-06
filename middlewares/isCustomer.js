export const isCustomer = (req, res, next) => {
  if (!req.user) {
    return res.status(401).json({ message: "User not authenticated" });
  }

  if (req.user.role !== "customer") {
    return res.status(403).json({ message: "Only customers can book properties" });
  }

  next();
};
