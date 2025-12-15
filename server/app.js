const express = require('express');
const cors = require('cors');

const compareRoute = require('./routes/compare.route');

const app = express();
app.use(cors());
app.use(express.json());
app.use('/api/compare', compareRoute);

app.use(express.static('public'));

app.listen(3000, () => {
    console.log('Server running on http://localhost:3000');
});
