const jwt =require("jsonwebtoken") 

const jwtMiddleware=(req,res,next)=>{
    console.log("inside jwtmiddleware");

    const token=req.headers['authorization'].split(" ")[1]
    
    try {
        const jwtResponse=jwt.verify(token,process.env.JWT_PASSWORD)
        req.userId=jwtResponse.userId
        // console.log("response",new Date(jwtResponse.iat * 1000).toLocaleString());  //iat stands for time when build the tooken
        next()
    } catch (error) {
        console.log("error in authorization : "+error);
        res.status(401).json("authorization fail")
    }
}

module.exports=jwtMiddleware