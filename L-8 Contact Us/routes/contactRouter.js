
// core module
const path =  require('path');

// external module
const express = require('express');

// local module
const rootDir = require('../utils/pathUtil');
const contactRouter = express.Router();

contactRouter.get('/contact-us', (req, res, next) => {
    res.sendFile(path.join(rootDir + '/views/contact-us.html'));

})

contactRouter.post('/contact-us', (req, res, next) => {
    console.log('form body:', req.body);
res.sendFile(path.join(rootDir + '/views/contact-success.html'));

})


module.exports = contactRouter;