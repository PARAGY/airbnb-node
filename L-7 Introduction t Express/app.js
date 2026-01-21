// core module
// const http = require ('http');

// external module
const express =  require('express');


// Load user module
const requestHandler = require('./user');


const app = express();

app.get ("/",(req, res, next) => {
    console.log('First In the middleware!', req.url, req.method);
    res.send ('<p>Welcime to Express</p>'); 
    next( );
});
app.post ("/",(req, res, next) => {
    console.log('First In the middleware!', req.url, req.method);
    res.send ('<p> to Express</p>'); 
});
app.use ("/submit-details", (req, res, next) => {
    console.log('Second In the middleware!', req.url, req.method);
        res.send ('<p>Second In the middleware!</p>'); 

});
app.use(requestHandler)


const port = 3000;
app.listen(port, () =>{
    console.log(`server running at http://localhost:${port}/`);
});
