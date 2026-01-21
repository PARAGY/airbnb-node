// const { log } = require('console');
const http = require ('http');
 

const server = http.createServer((req, res) => {
    console.log(req.url , req.headers, req.method);

if (req.url === '/' ) {
     res.setHeader('Content-Type', 'text/html');
    res.write('<html>');
    res.write('<head><title>My First Page</title></head>');
    res.write('<body>');
    res.write('<h1>Hello World</h1>');
    res.write('</body>');
    res.write('</html>');
   return  res.end( );
}else if (req.url === '/products'){
     res.setHeader('Content-Type', 'text/html');
    res.write('<html>');
    res.write('<head><title>checkout our products</title></head>');
    res.write('<body>');
    res.write('<h1>about yourself</h1>');
    res.write('</body>');
    res.write('</html>');
     res.end( );
} else {
    res.setHeader('Content-Type', 'text/html');
    res.write('<html>');
    res.write('<head><title>My First Page</title></head>');
    res.write('<body>');
    res.write('<h1>Page Not Found</h1>');
    res.write('</body>');
    res.write('</html>');
    res.end( );

}
}
);
const port = 3000;
server.listen(port, () =>{
    console.log(`server running at http://localhost:${port}/`);
});
