const mongoose = require("mongoose");

mongoose.connect(
  "mongodb+srv://username:password@cluster.mongodb.net/portfolioDB"
)
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

module.exports = mongoose;