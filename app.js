const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
require("dotenv").config();


//solution of Error: querySrv ECONNREFUSED _mongodb._tcp.cluster0.cfc6ypb.mongodb.net
const dns = require("dns");
dns.setServers(["1.1.1.1", "8.8.8.8"]);



const app = express();

mongoose.connect(process.env.MONGODB_URI)
.then(() => {
    console.log("Database Connected");
})
.catch((err) => {
    console.log(err);
});

const PORT = process.env.PORT || 5000;

const todoRoutes = require("./routes/todoRoutes");

app.use(cors());
app.use(express.json());

app.use("/api/todos", todoRoutes);

app.get("/", (req, res) => {
    res.send("Todo API is Running...");
});

app.listen(PORT, () => {
    console.log(` Server running on http://localhost:${PORT}`);
});