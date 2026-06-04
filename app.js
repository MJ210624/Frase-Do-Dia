const express = require('express');
const axios = require('axios');
const path = require('path');

const app = express();
const PORT = 3000;

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(express.static(path.join(__dirname, 'public')));

app.get('/', async (req, res) => {
    try {
        const response = await axios.get(
            'https://ron-swanson-quotes.herokuapp.com/v2/quotes'
        );

        const quote = response.data[0];

        res.render('index', {
            quote
        });

    } catch (error) {

        res.render('index', {
            quote: 'Nunca meio faça duas coisas. Faça uma coisa inteira.'
        });

    }
});

app.listen(PORT, () => {
    console.log(`Servidor executando em http://localhost:${PORT}`);
});