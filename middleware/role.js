module.exports = function permit(...allowedRoles) {
  return (req, res, next) => {
    const role = req.user && req.user.role;
    if (allowedRoles.includes(role)) {
      next();
    } else {
      res.status(403).json({ message: "Access denied" });
    }
  };
};
