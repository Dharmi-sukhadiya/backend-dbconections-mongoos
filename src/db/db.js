const mongoos=require("mongoose");

async function connectDB() {
    await mongoos.connect("mongodb+srv://sec-pro-dbuser:123@secondpro-cluster.fug8qxo.mongodb.net/helley")
    console.log("connected to db")
}
module.exports=connectDB