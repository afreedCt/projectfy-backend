const { mongoose } = require("mongoose");

const connectionString=process.env.CONNECTION_STRING

mongoose.connect(connectionString).then((res)=>{
    console.log("connected to mongodb");
}).catch((err)=>console.log("error to connect db :",err))