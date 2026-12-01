// Begrense hvem som kan logge inn

// Hvilke måter å autentisere på JWT og Sessions

import { jwt } from "jsonwebtoken";

export const auth = (req, res, next) => {
  const autHeader = req.headers.authorization;

  if (!autHeader) {
    return res.status(401).json({ message: "No token provided" });
  }
  // "Bearer" "token(lang greie"
  const [type, token] = autHeader.split(" ");
  if (type !== "Bearer" || !token) {
    return res
      .status(401)
      .json({ message: "Invalid authorization header or token" });
  }
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch (error) {
    return res.status(401).json({ message: "Invalid or expired token" });
  }
};
