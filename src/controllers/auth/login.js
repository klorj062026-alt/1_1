import { User } from "../../models/user.model.js";
import { createAccessToken } from "../../services/createAccessToken.js";

export const login = async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({
    where: { email: email },
  });

  if (!user) {
    return res.status(404).json({ message: "Invalid email or password" });
  }

  // Here you would typically compare the password with the hashed password
  // if (password === user.password) {
  //   // Generate JWT token or session
  // }

  const isPasswordCorrect = password === user.password;

  if (!isPasswordCorrect) {
    return res.status(401).json({ message: "Invalid email or password" });
  }

  // Lag accesstoken og refreshtoken

  const accessToken = createAccessToken(user);

  return res.status(200).json({ accessToken });
};

// const refreshToken = createRefreshToken();
