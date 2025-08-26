const { v4: uuidv4 } = require("uuid"); //for uuid;
const express = require("express");
const app = express();
const path = require("path");
let port = 8080;

//File setup -->>

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views")); //for views folder
app.use(express.static(path.join(__dirname, "public"))); //for public folder

//Immaginarry database::-->>

let posts = [
  {
    id: uuidv4(),
    username: "nuralfaz",
    content: "i love coding",
    url: "https://picsum.photos/200/300?grayscale",
  },
  {
    id: uuidv4(),
    username: "monower",
    content: "i love business",
    url: "https://picsum.photos/seed/picsum/200/300",
  },

  {
    id: uuidv4(),
    username: "sanowarjahid",
    content: "i love studing",
    url: "https://picsum.photos/id/1/200/300",
  },
];

//routes::-->>

app.get("/posts", (req, res) => {
  res.render("index", { posts });
});

app.get("/posts/new", (req, res) => {
  // res.render("new");
  res.render("new");
});

//view post:

app.get("/posts/:id", (req, res) => {
  let { id } = req.params;
  console.log(id);
  let find = posts.find((p) => p.id === id);
  console.log(find);
  res.render("view", { find });
});

//add post:

//Connected with port-->>

app.listen(port, () => {
  console.log("Node is Connected on:", port);
});
