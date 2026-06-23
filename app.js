const express = require("express");
const bodyParser = require("body-parser");
const methodOverride = require("method-override");

const app = express();

app.set("view engine", "ejs");

app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static("public"));
app.use(methodOverride("_method"));

app.use("/", require("./routes/productRoutes"));
app.use("/", require("./routes/purchaseRoutes"));

app.listen(3000, () => {
   console.log("Server Running");
});