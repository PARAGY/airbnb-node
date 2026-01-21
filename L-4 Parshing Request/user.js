const fs = require ('fs');

const userRequestHandler= (req, res) => {
console.log('Request URL:', req.url);
console.log('Request Method:', req.method);

if (req.url === '/' ) {
    res.setHeader('Content-Type', 'text/html');
    res.write('<html>');
    res.write('<head><Complete Code</title></head>');
    res.write('<body>');
    res.write('<h1>Enter Your Details:</h1>');
    res.write('<form action="/submit-details" method="POST">');
    res.write ('<input type="text" placeholder="Enter your name" name="username"><br>');
    res.write ('<label for="male">Male:</label>');
    res.write ('<input type="radio" id="male" name="gender" value="male">');
    res.write ('<label for="female">Female:</label>');
    res.write ('<input type="radio" id="female" name="gender" value="female">');  
    res.write ('<br><input type="submit" value="Submit">');  
    res.write ('</form>');
    res.write('</body>');
    res.write('</html>');
    return  res.end( );
} else if (req.url.toLowerCase() === '/submit-details' && 
            req.method === 'POST'){
                const body = [];
        //    reading chunks of data
            req.on('data' ,(chunk)=>{
                console.log(chunk);
                body.push(chunk);
            });
            // Buffering chunk complete data
            req.on('end', ()=>{
                const parshedBody = Buffer.concat(body).toString( );
                console.log(parshedBody);
                // Parsing the data
                const params = new URLSearchParams(parshedBody);
                // const bodyObject = { };
                // for (const [key, value] of params.entries( ) ){
                //     bodyObject[key] = value;
                // }
                const bodyObject = Object.fromEntries(params);
                console.log(bodyObject);
                fs.writeFileSync('user.txt', JSON.stringify(bodyObject));

            })

        res.statusCode = 302;
        res.setHeader('Location', '/');
        return res.end( ); 

            }
    res.setHeader('Content-Type', 'text/html');
    res.write('<html>');
    res.write('<head><Complete Code</title></head>');
    res.write('<body>');
    res.write('<h1>congratulations</h1>');
    res.write('</body>');
    res.write('</html>');
    res.end( );

};

module.exports = userRequestHandler;
