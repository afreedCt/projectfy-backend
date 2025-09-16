const multer = require('multer')

const storage=multer.diskStorage({
    destination:(req,files,callback)=>{
        callback(null,'./uploads')
    },
    filename:(req,files,callback)=>{
        callback(null,`projectfy-image-${Date.now()}-${files.originalname}`)
    }
})

const multerMiddleware=multer({storage})
module.exports=multerMiddleware