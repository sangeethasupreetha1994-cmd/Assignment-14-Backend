const mongoose = require("mongoose");

const dbConnection = async () => {
    try {
        await mongoose.connect(process.env.ATLAS_URL);

        console.log("Database Connected Successfully");
    } catch (err) {
        console.log(err);
        process.exit(1);
    }
};

module.exports = dbConnection;