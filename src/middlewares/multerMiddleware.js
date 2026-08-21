const multer=require('multer');
const path=require('path');

const storageConfiguration=multer.diskStorage({
    destination:(req,File,next)=>{
        console.log(path.resolve('uploads'));
        next(null,'uploads/');
    },
    filename:(req,file,next)=>{
        console.log(file);
        next(null,`${Date.now()}${path.extname(file.originalname)}`);
    }
});
const uploader=multer({storage:storageConfiguration});

module.exports=uploader;