const mongoose = require("mongoose");

const connectdb = async()=>{
    try {
        await mongoose.connect(process.env.Mongo_URL);
        console.log("MongoDB Connected Successfully");
    }catch(error){
        console.log("MongoDB Connection was Failed", error.message);
        process.exit(1);
    }
};
module.exports = connectdb;