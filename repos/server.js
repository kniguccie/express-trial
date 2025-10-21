const express = require('express');
const dotenv = require('dotenv');
const connectDB = require('./config/db');

dotenv.config();
const app = express();

// middleware : parse json
app.use(express.json());

//connect DB
connectDB();

//routes
app.use('/students',require('./routes/studentRoutes'));

//default route(home page)
app.get("/", (req,res) => {
  res.send('API Server for Express.js is up and running.......');
});


//start server
const PORT = process.env.PORT || 5000

app.listen(PORT, () => console.log(`server is running on http://localhost:${PORT}`));