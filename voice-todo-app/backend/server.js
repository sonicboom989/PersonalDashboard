const express = require('express');
const db = require('./database');
const cors = require('cors');

const app = express();
const PORT = 3001;

// Enable CORS and JSON parsing
app.use(cors());
app.use(express.json());

app.get('/', (req, res)=>{
    res.send('Server is running!');
});

app.post('/api/submit-voice', (req, res)=>{
    console.log('Received:', req.body);
    res.json({message: 'Data received', status: 'pending'}
    );
});

app.listen(PORT, () => {
    console.log('Server running on http://localhost:' + PORT);
});