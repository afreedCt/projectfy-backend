const express = require("express");
const router = new express.Router();
const {
  registerController,
  loginController,
  updateUserProfileController,
} = require("../controller/userController");
const {
  addProjectController,
  homeProjectController,
  allProjectsController,
  userProjectsController,
  updateProjectController,
  deleteProjectController,
} = require("../controller/projectController");
const jwtMiddleware = require("../middleware/jwtMiddleware");
const multerMiddleware = require("../middleware/multerMiddleware");

router.post("/register", registerController);
router.post("/login", loginController);
router.post(
  "/add-project",
  jwtMiddleware,
  multerMiddleware.single("projectImage"),
  addProjectController
);
router.get("/get-homeprojects", homeProjectController);
router.get("/get-allprojects", jwtMiddleware, allProjectsController);
router.get("/get-userprojects", jwtMiddleware, userProjectsController);
router.put(
  "/update-project/:id",
  jwtMiddleware,
  multerMiddleware.single("projectImage"),
  updateProjectController
);
router.delete("/delete-project/:id", jwtMiddleware, deleteProjectController);
router.put('/update-user-profile',jwtMiddleware,multerMiddleware.single("profilePic"),updateUserProfileController)

module.exports = router;
