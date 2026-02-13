const express = require('express');

const app = express();

app.use(express.json());

app.get('/movies/:id/:name', (req, res) => {

    res.json({
        params: req.params,
        query: req.query
    });
});

app.post('/movies', (req, res) => {

    res.json({
        body: req.body
    });
});

app.listen(3000, () => {
    console.log('server listening on port 3000');
});

