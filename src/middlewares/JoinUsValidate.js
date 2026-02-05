export const validateJoinUs = (req, res, next) => {
  const { name, email, country, phoneNumber, joinAs } = req.body;

  if (!name || !email || !country || !phoneNumber || !joinAs) {
    return res.status(400).json({
      message: "All required fields must be provided",
    });
  }

  const allowedJoinAs = ["individual", "partner", "institution"];
  if (!allowedJoinAs.includes(joinAs)) {
    return res.status(400).json({
      message: "Invalid joinAs value",
    });
  }

  const emailRegex = /^\S+@\S+\.\S+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({
      message: "Invalid email format",
    });
  }

  next();
};
