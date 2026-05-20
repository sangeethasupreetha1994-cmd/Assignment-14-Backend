const express = require("express");

const app = express();

require("dotenv").config();

const cors = require("cors");


// DATABASE CONNECTION
const dbConnection =
require("./config/dbConnection");


// ROUTES
const authRoutes =
require("./routes/auth.routes");

const userRoutes =
require("./routes/user.routes");

const customerRoutes =
require("./routes/customer.routes");


// MIDDLEWARE
app.use(cors());

app.use(express.json());


// API ROUTES
app.use("/auth", authRoutes);

app.use("/users", userRoutes);

app.use("/customers", customerRoutes);


// DATABASE CONNECT
dbConnection();


// SERVER
const PORT = process.env.port || 8081;

app.listen(PORT, () => {

    console.log(
        `Server running on port ${PORT}`
    );
});