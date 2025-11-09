exports.getAdminData = (req, res) => {
  res.json({ message: "Welcome, Admin!" });
};
exports.getEditorData = (req, res) => {
  res.json({ message: "Welcome, Editor!" });
};
exports.getViewerData = (req, res) => {
  res.json({ message: "Welcome, Viewer!" });
};
