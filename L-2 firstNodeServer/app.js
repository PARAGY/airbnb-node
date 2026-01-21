// const { log } = require('console');
const http = require ('http');
 

const server = http.createServer((req, res) => {
    console.log(req);
     process.exit();  // to stop event loop

});
const port = 3000;
server.listen(port, () =>{
    // console.log(`server listening on port ${port}`);
    console.log(`server running at http://localhost:${port}/`);
});
