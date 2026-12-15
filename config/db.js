const mongoose = require("mongoose");

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);

        console.log("You successfully connected to MongoDB!");
    } catch (err) {
        console.error("MongoDB Connection Error:", err.message);
        throw err;
    }
};

module.exports = connectDB;