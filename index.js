const express = require('express');
const app = express();
const db = require('./utils/db-connection');
const studentRoutes = require('./routes/studentRoutes');

const studentModel = require('./models/students');

app.use(express.json());

app.get('/', (req, res) => {
    res.send('Hello, World!');
});

app.use('/students', studentRoutes);

db.sync({force:false}).then(() => {
    app.listen(3000, () => {
    console.log('Server is running on http://localhost:3000');
})
}).catch(err => {
    console.log(err);
});


app.listen(3000, () => {
    console.log('Server is running on http://localhost:3000');
});