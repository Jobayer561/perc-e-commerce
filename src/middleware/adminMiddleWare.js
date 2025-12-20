export const adminMiddleWare = (req, res, next) => {
  if (req.user.role !== "ADMIN") {
    return res
      .status(403)
      .json({ status: "error", message: "Forbidden: Admin Only" });
  }
  next();
};
