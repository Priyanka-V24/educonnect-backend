const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(bodyParser.json());

// Test if routes exist before loading
try {
    app.use('/auth', require('./routes/auth'));
    app.use('/email', require('./routes/email'));
    app.use('/notify', require('./routes/notifications'));
} catch(e) {
    console.log('Route error:', e.message);
}

app.get('/', (req, res) => res.send('EduConnect Backend Running'));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));