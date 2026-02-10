require('dotenv').config();
const express = require('express');

const app = express();

const PORT = 4000;


app.get('/', (req, res) => {
    res.send('Hello World');
});

app.get('/about', (req, res) => {
    res.send('<h1>This is about page</h1>');
});

app.listen(process.env.PORT, () => {
    console.log(`Server is running on port ${process.env.PORT}`);
});