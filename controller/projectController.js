const projects = require("../Models/projectModel");

exports.addProjectController = async (req, res) => {
  console.log("inside add projectControlller");
  const { projectTitle, languages, githubLink, websiteLink, projectOverview } =
    req.body;
  const userId = req.userId;
  const imageName = req.file.filename;

  try {
    const projectExist = await projects.findOne({ githubLink });
    if (projectExist) {
      res.status(406).json({
        message: "project already exist with this githubLink : ",
        githubLink,
      });
    } else {
      const project = new projects({
        projectTitle,
        languages,
        githubLink,
        websiteLink,
        projectOverview,
        projectImage: imageName,
        userId,
      });
      await project.save();
      res.status(200).json({ message: "project added sucessfully", project });
    }
  } catch (error) {
    console.log("error to add project (project Controller) : ", error);
    res.status(401).json(error);
  }
};
// for home page
exports.homeProjectController = async (req, res) => {
  try {
    const homeProjects = await projects.find().limit(3);
    res.status(200).json(homeProjects);
  } catch (error) {
    console.log("error to get project details (project Controller) : ", error);
    res.status(401).json(error);
  }
};

exports.allProjectsController = async (req, res) => {
  console.log("query",req.query)
  const {search}=req.query
  try {
    const allProjects = await projects.find({languages:{$regex:search,$options:"i"}});
    res.status(200).json(allProjects);
  } catch (error) {
    console.log("error to get all projects (projectcontroller) : ", error);
    res.status(401).json(error);
  }
};

exports.userProjectsController = async (req, res) => {
  try {
    const userId = req.userId;
    const userProjects = await projects.find({ userId });
    res.status(200).json(userProjects);
  } catch (error) {
    console.log("error to get user project (projectcontroller) : ", error);
    res.status(401).json(error);
  }
};

exports.updateProjectController = async (req, res) => {
  console.log("inside update project controller");
  const { id } = req.params;
  const {
    projectTitle,
    projectImage,
    languages,
    githubLink,
    websiteLink,
    projectOverview,
  } = req.body;
  const uploadImage = req.file ? req.file.filename : projectImage;
  const userId = req.userId;

  try {
    const updatedProject = await projects.findByIdAndUpdate(
      { _id: id },
      {
        projectTitle,
        projectImage: uploadImage,
        languages,
        githubLink,
        websiteLink,
        projectOverview,
        userId,
      },
      { new: true }
    );
    await updatedProject.save();
    // console.log("updated project ", updatedProject);

    res.status(200).json(updatedProject);
  } catch (error) {
    console.log("error to update a project ", error);
    res.status(401).json(error);
  }
};

exports.deleteProjectController=async (req,res)=>{
  const {id}=req.params
  try {
    const deletedProject=await projects.findByIdAndDelete({_id:id})
    res.status(200).json({messgae:"project deleted successfully",deletedProject})
  } catch (error) {
    console.log("error to delete a project : ",error)
    res.status(401).json(error)
  }
}