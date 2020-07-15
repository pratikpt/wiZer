const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
require('dotenv').config();

const app = express();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

const uri = process.env.ATLAS_URI;
mongoose.connect(uri, { useNewUrlParser: true, useCreateIndex: true, useUnifiedTopology: true }
);
const connection = mongoose.connection;
connection.once('open', () => {
    console.log("MongoDB database connection established successfully");
})
const requireToken = require('./middleware/requireAuthToken')

const artworkRouter = require('./routes/artwork');
const usersRouter = require("./routes/users");

app.use('/art', artworkRouter);
app.use('/users', usersRouter);

// testing
app.get('/', requireToken, (req, res) => {
    res.send("your email is" + req.user.username)
})


app.listen(port, () => {
    console.log(`Server is running on port: ${port}`);
});
