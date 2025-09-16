const mongoose=require('mongoose')

const projectModel=new mongoose.Schema({
    projectTitle:{
        type:String,
        required:true
    },
    projectImage:{
        type:String,
        required:true
    },
    languages:{
        type:String,
        required:true
    },
    githubLink:{
        type:String,
        required:true,
        unique:true
    },
    websiteLink:{
        type:String,
        required:true
    },
    projectOverview:{
        type:String,
        required:true
    },
    userId:{
        type:String,
        required:true
    }
})

const projects=mongoose.model("projects",projectModel)
module.exports=projects