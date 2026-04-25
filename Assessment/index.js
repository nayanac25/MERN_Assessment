//MongoDB

//1. - db.users.insertOne({"name":"Nayana","course":"MERN Stack","email":"nayana@gmail.com","mentor":"Pratik Sabale","address":"Pune"})

//2.1 - db.users.find()

//2.2 - db.users.findOne({},{"name":1,"email":1})

//2.3 - db.users.updateOne({"name":"Nayana"},{$unset:{"name":"Nayana"}})**
//2.3 - db.users.updateOne({"name":"Nayana"},{$set:{"name":"Sakshi"}})**

//2.4 - db.users.deleteOne({"name":"Nayana"})

//Difference between find() and findOne()?
// find() : It helps to find all documents in the collection of DataBase
//syntax- db.collectionName.find()

//findOne() : It helps to find a first/particular document in the collection
//syntax- db.collectionName.findOne()


//node.js+ express.js
//1.
const express=require("express");

const app=express();

app.get("/",(req,res)=>{
    res.send("<h1>This is Home page</h1>");
});

const PORT=3000
const HOST="127.0.0.1"

app.listen(PORT,HOST,(req,res)=>{
    console.log(`Server is up on http://${HOST}:${PORT}`)
});


//2.
//1. express.json() - used to parse incoming JSON data from request body
//2. express.urlencoded() - used to parse form data
//3. express.static() - used to serve static files like HTML, CSS, Images etc


//3.
const express = require("express");
const app = express();

app.use(express.urlencoded({ extended: true }));

app.post("/submit", (req, res) => {
    const { name, email } = req.body;

    if (!name || !email) {
        return res.send("Please provide name and email");
    }

    res.send(`Form submitted successfully! Name: ${name}, Email: ${email}`);
});

const PORT=3000
const HOST="127.0.0.1"

app.listen(PORT,HOST, (req,res) => {
    console.log(`Server is up on http://${HOST}:${PORT}`);
});

// for form - create a file with .ejs extension and in that file create form
<form action="/submit" method="POST">
  <input type="text" name="name" placeholder="Enter Name" />
  <input type="email" name="email" placeholder="Enter Email" />
  <button type="submit" value="submit">Sign Up</button>
</form>


//4.
//express.JSON() is the built-in middleware that parses incoming request with JSON data and make it available for the req.body
//It coverts the data into JavaScript object so that it can be easily available


//5.
//Routing in Express.Js means it decides which code should run on specific request comes from the client
const express = require("express");
const app = express();

// GET route
app.get("/", (req, res) => {
    res.send("Home Page");
});

// GET route
app.get("/about", (req, res) => {
    res.send("About Page");
});

// POST route
app.post("/data", (req, res) => {
    res.send("Data received via POST");
});

const PORT=3000
const HOST="127.0.0.1"

app.listen(PORT,HOST, (req,res) => {
    console.log(`Server is up on http://${HOST}:${PORT}`);
});


