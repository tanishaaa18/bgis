const express = require('express');
const app = express();
const http = require('http');
const server = http.createServer(app);
const { Server } = require("socket.io");
const io = new Server(server);
const path = require('path');

const port = process.env.PORT || 3000;

app.use(express.static(path.join(__dirname, 'public')));
app.set('view engine', 'ejs');

let teams = require('./teams.js'); // your teams array

// User panel
app.get('/', (req, res) => {
  res.render('index', { teams });
});

// Admin panel
const basicAuth = require('express-basic-auth');
app.use('/admin', basicAuth({
    users: { 'admin1': 'password1', 'admin2': 'password2' },
    challenge: true,
    realm: 'BGIS Admin'
}));
app.get('/admin', (req,res)=>{
    res.render('admin', { teams });
});

// Socket.io updates
io.on('connection', (socket)=>{
    console.log('User connected');
    socket.emit('updateTable', teams);
});

server.listen(port, () => {
    console.log(`Server running on port ${port}`);
});