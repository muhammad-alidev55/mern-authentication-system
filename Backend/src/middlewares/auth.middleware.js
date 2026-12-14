import jwt from "jsonwebtoken";
import ErrorHandler from "./error.middleware.js";
import userModle from "../models/user.model.js";

export const isAuthenticated = async (req, res, next) => {
  const { token } = req.cookies;

  if (!token) {
    return next(new ErrorHandler("User not logged in.", 400));
  }
  const decoded = await jwt.verify(token, process.env.JWT_SECRET_KEY);

  req.user = await userModle.findById(decoded.id);

  next();
};
