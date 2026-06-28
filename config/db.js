const mongoose = require("mongoose");
const dburl =
  "mudeer338_db_user:<db_password>@cluster0.cnnrz3x.mongodb.net/?appName=Cluster0";

const connect = () => {
  mongoose
    .connect(dbUrl)
    .then(() => {
      console.log("Connected to MongoDB");
    })
    .catch((err) => {
      console.error("Error connecting to MongoDB:", err);
    });
};

module.exports = {
  connect,
};
