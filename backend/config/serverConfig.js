const express = require('express');
const path = require('path');
const cors = require('cors');
const fs = require('fs');
const morgan = require('morgan');
const cookieParser = require('cookie-parser');
const removeHttpHeader = require('../middleware/removeHttpHeader');

const accessLogStream = fs.createWriteStream(
  path.join(__dirname, `../logs/access_${new Date().toISOString().split('T')[0]}.log`),
  { flag: 'a' },
);

const corsOptions = {
    origin: [process.env.CLIENT_URL],
    redentials: true 
}

const serverConfig = (app) =>{
    app.use(cors(corsOptions));
    app.use(express.urlencoded({extended: true}));
    app.use(express.json());
    app.use(morgan('combined', {stream: accessLogStream}));
    app.use(removeHttpHeader);
    app.use(cookieParser());
}

module.exports = {
    serverConfig
};

