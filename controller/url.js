
const shortid=require("shortid");
const Url=require("../model/url");


async function handleNewGeneratedShortUrl(req,res){
    const body=req.body;
    if(!body.url) return res.status(400).json({error:"Url is requried"});
    const shortID=shortid();
    await Url.create({
        shortId:shortID,
        redirectUrl:body.url,
        visitHistory:[],
    });
    return res.render("home",{
        id:shortID
    })

}

async function handleGetAnylatic(req,res){
    const shortId=req.params.shortId;
    console.log(shortId);
     const docu=await Url.findOne({
        shortId
    })
    return res.json({
        totalClicked:docu.visitHistory.length,
        anylatic:docu.visitHistory,
    });

}

module.exports={
   handleNewGeneratedShortUrl, 
   handleGetAnylatic,
}