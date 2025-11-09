const express = require("express");
const router = express.Router();
const jwt = require("jsonwebtoken");
const auth = require("../middleware/auth");
const permit = require("../middleware/role");
const userController = require("../controllers/userController");
router.get("/admin", auth, permit("admin"), userController.getAdminData);
router.get("/editor", auth, permit("admin", "editor"), userController.getEditorData);
router.get("/viewer", auth, permit("admin", "editor", "viewer"), userController.getViewerData);
router.post("/generate-token", (req, res) => {
  const role = req.body.role;
  if (!role) return res.status(400).json({ message: "role required" });
  const token = jwt.sign({ role }, process.env.JWT_SECRET || "changeme", { expiresIn: "1h" });
  res.json({ token });
});
module.exports = router;
