const mongoose =require("mongoose");
function connectDB(){
    mongoose.connect(process.env.MONGO_URI).then(()=>{
        console.log("Mongo DB connected sucessfully")
    })
    .catch((error)=>{
        console.log("DB connection failed",error)
    })
}
module.exports =connectDB;