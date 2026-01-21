const express = require('express');

const app = express();

// parse x-www-form-urlencoded bodies so req.body works
app.use(express.urlencoded({ extended: true }));

app.use((req, res, next) => {
    console.log('First In the middleware!', req.url, req.method);

    next();
});

app.use((req, res, next) => {
    console.log('Second In the middleware!', req.url, req.method);

    next();
});

app.get('/', (req, res, next) => {
    console.log('Handling  / for GET', req.url, req.method);
    res.send('<h1>Welcome to Express</h1>');
    // removed next() because response already sent
});

app.get('/contact-us', (req, res, next) => {
    console.log('Handling  /contact-us for GET', req.url, req.method);
    res.send(
        `<h1>please give your detail</h1>
        <form action="/contact-us" method="POST">
            <input type="text" name="username" placeholder="Enter your name">
            <input type="text" name="email" placeholder="Enter your email"><br>
            <input type="submit">
        </form>`
    );
});

app.post('/contact-us', (req, res, next) => {
    console.log('Handling  /contact-us for POST', req.url, req.method);
    console.log('form body:', req.body);
    res.send(`<h1>We will contact you soon</h1>`);
});

const port = 3000;
app.listen(port, () => {
    console.log(`server running at http://localhost:${port}/`);
});
