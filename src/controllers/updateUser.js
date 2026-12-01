import { User } from "../models/user.model.js";

export const updateUser = (req, res) => {
  const id = req.params.id;

  const { username, email, password } = req.body;

  console.log("username:", username);

  User.update(
    { name: username, email: email, password: password },
    { where: { id: id } },
  );

  res.status(200).json({ data: "User was updated" });
};
