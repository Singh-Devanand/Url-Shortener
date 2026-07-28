const express=require("express");
const path=require("path");
const app=express();
const { connectToMongoDb }=require("./connect");
const staticRoute=require("./routes/staticRouter") ;
const PORT=8001;

connectToMongoDb("mongodb://localhost:27017/short-url").then(()=> console.log("connected to mongodb"));

app.set("view engine","ejs");
app.set("views",path.resolve("./views"));

const urlRouter=require("./routes/url");
const Url = require("./model/url");
app.use(express.json());
app.use(express.urlencoded({extended:false}));

app.use("/url",urlRouter);

app.use("/",staticRoute);



app.get("/:shortId", async (req, res) => {
    const shortId = req.params.shortId;

    const docu = await Url.findOneAndUpdate(
        {
            shortId: shortId,
        },
        {
            $push: {
                visitHistory: {
                    timeStamp: Date.now(),
                },
            },
        }
    );

    res.redirect(docu.redirectUrl);
});

app.listen(PORT,()=>{
    console.log(`Server started at port No: ${PORT}`);
})