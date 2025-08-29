require('dotenv').config();
const express = require('express');
const morgan = require('morgan');
const cors = require('cors');
const app = express();
const { mongoose } = require('./database.js');

//settings
app.set('port', process.env.PORT || 3000)

// Middlewares

app.use(morgan('dev'));
app.use(express.json());
app.use(cors({ origin : 'http://localhost:4200'}));
// Routes
app.use('/api/employees',require('./routes/employee.routes.js'));


// Starting the server
app.listen(app.get('port'), () => {
    console.log(`Server listening on http://localhost:${app.get('port')}`)
});
