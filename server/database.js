const mongoose = require("mongoose");
const { MONGOOSE_URL_DATABASE } = require("./config/variables.js");

const URI = MONGOOSE_URL_DATABASE;

mongoose.connect(URI)
    .then((db) => console.log('DB is connected'))
    .catch((err) => console.error('error connection'));

module.exports = mongoose;
