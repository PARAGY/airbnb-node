// core module
const path =  require('path');

// external module
const express = require('express');

// local module
const rootDir = require('./utils/pathUtil');
const homeRouter = require('./routes/homeRouter');
const contactRouter = require('./routes/contactRouter');

const app = express();

app.use(express.urlencoded());

app.use(homeRouter);
app.use(contactRouter);

app.use((req,res,next) => {
    res.sendFile(path.join(rootDir + '/views/404.html'));
    
    })

const port = 3000;
app.listen(port, () => {
    console.log(`server running at http://localhost:${port}/`);
});
