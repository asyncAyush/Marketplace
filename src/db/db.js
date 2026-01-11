const mongoose = require('mongoose')


async function connectdb(){
    try{
        await mongoose.connect(process.env.MONGO_URI)
        console.log("database connected seccesfully")
    }catch(err){
        console.log("database connection faild",err)
    }
}
module.exports = connectdb