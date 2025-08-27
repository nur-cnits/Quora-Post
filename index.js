const { v4: uuidv4 } = require("uuid"); //for uuid;
const express = require("express");
const app = express();
const path = require("path");
const methodOverride = require("method-override"); //for Patch and delate
let port = 8080;

//File setup -->>

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views")); //for views folder
app.use(express.static(path.join(__dirname, "public"))); //for public folder
app.use(express.urlencoded({ extended: true })); // for decode post request
app.use(methodOverride("_method")); //Patch and delate
//Immaginarry database::-->>

let posts = [
  {
    id: uuidv4(),
    username: "nuralfaz",
    content:
      "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Itaque quia voluptatum quo perspiciatis dolor doloribus praesentium ut consequatur. Facere, cum?",
    url: "https://picsum.photos/200/300?grayscale",
  },
  {
    id: uuidv4(),
    username: "monower",
    content:
      "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Itaque quia voluptatum quo perspiciatis dolor doloribus praesentium ut consequatur. Facere, cum?",
    url: "https://picsum.photos/seed/picsum/200/300",
  },

  {
    id: uuidv4(),
    username: "sanowarjahid",
    content:
      "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Itaque quia voluptatum quo perspiciatis dolor doloribus praesentium ut consequatur. Facere, cum?",
    url: "https://picsum.photos/id/1/200/300",
  },
];

//routes::-->>

app.get("/posts", (req, res) => {
  res.render("index", { posts });
});

//add post form:->

app.get("/posts/new", (req, res) => {
  res.render("new");
});

//view post:->

app.get("/posts/:id", (req, res) => {
  let { id } = req.params;
  let find = posts.find((p) => p.id === id);
  res.render("view", { find });
});

//add post (POST REQUEST):->

app.post("/posts", (req, res) => {
  let id = uuidv4();
  let { username, content, url } = req.body;
  if (!username) username = "Anonymous";
  if (!content) content = "No content provided";
  if (!url) url = "https://via.placeholder.com/200";
  posts.push({ id, username, content, url });
  res.redirect("/posts");
});

//Edit Spacific post (PATCH REQUEST):->

app.get("/posts/:id/edit", (req, res) => {
  let { id } = req.params;
  let find = posts.find((p) => p.id === id);
  if (!find) {
    return res.send("Post not found!");
  }
  res.render("edit", { find, id });
});

app.patch("/posts/:id", (req, res) => {
  let { id } = req.params;
  let newContent = req.body.content;
  let newurl = req.body.url;
  let findPost = posts.find((p) => p.id === id);
  findPost.content = newContent;
  findPost.url = newurl;
  res.redirect("/posts");
});

//Delate post:->

app.delete("/posts/:id", (req, res) => {
  let { id } = req.params;
  posts = posts.filter((p) => p.id != id);
  res.redirect("/posts");
});

//Connected with port-->>

app.listen(port, () => {
  console.log("Node is Connected on:", port);
});
