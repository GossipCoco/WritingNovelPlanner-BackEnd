const bodyParser = require('body-parser')
const express = require("express");
const cors = require("cors");
require('dotenv').config();
const PORT = process.env.PORT || 4048;
const http = require('http')
const app = express();
const helmet = require("helmet")
const multer = require('multer');

const SocketIOController = require('./app/Controllers/SocktIOController')
const upload = multer();

const corsOptions = {
   
    origin: [
      'http://localhost:8083',

    ],
    cors: {
      methods: ["GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"],
      allowedHeaders: ["Content-Type", "Authorization"],
      credentials: true
    }
  }
app
    .use(cors(corsOptions))
    .use(bodyParser.urlencoded({ limit: '100mb', extended: true }))
    .use(express.json())
    .use(bodyParser.json({ limit: '100mb', extended: true }))
    .use(express.urlencoded({ extended: true }))
    .use('/images', express.static('public/images',
        {
            maxAge: '30d', // Cache pendant 30 jours
        }))
  .use(helmet())
    .use(function (req, res) {
    res.setHeader('Content-Type', 'application/json');
    res.status(404).send({ result: 'error' });
  })


  const serv = http.createServer( app);
    serv.listen(PORT, (err) => {
    if (err) {
        console.error('Failed to start server:', err);
    } else {
        console.log(`Server is running securely on port ${PORT}.`);
    }
    SocketIOController(serv, corsOptions)
    console.log(`Server is running on port ${PORT}.`);
});