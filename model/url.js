const mongooes=require("mongoose");
const urlSchema= new mongooes.Schema({
    shortId:{
        type:String,
        required:true,
        unique:true,
    },
   redirectUrl:{
    type:String,
     required:true,
   },
   visitHistory:[{timeStamp:{type:Number}}],
},
{timestamps:true});

const Url=mongooes.model("url",urlSchema);

module.exports=Url;