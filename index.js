const express = require("express");
const app = express();

const port = 8080;
const path = require("path");

app.set("view engine" , "ejs");

app.use(express.static(path.join(__dirname,"public")));


app.get("/rolldice" , (req ,res) => {
    let diceValue = Math.floor(Math.random()*6) +1 ;
    res.render("rolldice.ejs" , {diceValue});
});

app.get("/ig/:username" , (req ,res) => {
   let {username } = req.params;
   const instaData = require("./data.json");
   const data = instaData[username];
   if(data){
    res.render("instagram.ejs" , {data});
   }else
   res.render("error.ejs");
  
});

app.listen(port , () =>{
    console.log(`listening on port${port}`);
});

