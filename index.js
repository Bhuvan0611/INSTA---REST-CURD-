const express = require("express")
const app = express();

const port = 8080;

app.use(express.urlencoded({ extended: true }));
const path = require("path");

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(express.static(path.join(__dirname, "public")));

const { v4: uuidv4 } = require("uuid");

const methodoverride = require("method-override");

app.use(methodoverride('_method'));

let posts = [
    {
        id: uuidv4(),
        insta_ID: "BLAKHIL",
        image: "https://i.pinimg.com/564x/cd/5d/59/cd5d5932ed6891534c8c0a825366828e.jpg",
        caption: "A CUTE PUPPY",
    },

    {
        id: uuidv4(),
        insta_ID: "British Shorthair",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSnJB4lHUuoRrHDN-5_35slU1wQFDbEuuf2z13fUVwsJYrQoy9zrULomusZ4dWcM-CuuC0SnGfnnXeYYGkh6X14U1qLHffytmc0vH7N08E7vA&s=10",
        caption: "A CUTEE KITTYY",
    },

    {
        id: uuidv4(),
        insta_ID: "PARROT",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS3Alma4Aq_hBb1S2qACdbeq_G1Y2ufGG4RVdXQgI53roO8jp3ufyLzE03Y4DETvllfG5-oqxzszetZl-HWOhmQRTgZ1iop9DujBE8IegbRWw&s=10",
        caption: "A CUTE COLOURFULL PARROT",
    },

];

app.get("/posts", (req, res) => {
    res.render("index.ejs", { posts });
});

app.post("/posts", (req, res) => {
    let { insta_ID, image, caption } = (req.body);
    let id = uuidv4();
    posts.push(
        { id, insta_ID, image, caption }
    );

    res.redirect("/posts");
});


app.get("/posts/new", (req, res) => {
    res.render("new.ejs");
});

app.get("/posts/:id", (req, res) => {
    const { id } = req.params;
    let post = posts.find((p) => id === p.id);
    res.render("show.ejs", { post });

});

app.patch("/posts/:id/", (req, res) => {
    let { id } = req.params;
    let newcapt = req.body.caption;
    let post = posts.find((p) => p.id === id);
    post.caption = newcapt;

    res.redirect(`/posts/${id}`); // ✅ redirect to show page
});


app.get("/posts/:id/edit", (req, res) => {
    let { id } = req.params;
    let post = posts.find((p) => p.id === id);
    res.render("edit.ejs", { post });


});


app.delete("/posts/:id", (req, res) => {
    let { id } = req.params;
    posts = posts.filter((p) => p.id !== id);
    res.redirect("/posts");
});

app.listen(port, () => {
    console.log("Listening on port : 8080")
});
