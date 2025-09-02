const express = require('express');
const app = express();
const path = require('path');
const http = require("http");

const socketio = require("socket.io");
const server = http.createServer(app);
const io = socketio(server);

// Set EJS as view engine
app.set("view engine", "ejs");

// Serve static files from public folder
app.use(express.static(path.join(__dirname, 'public')));

// Socket.io connection
io.on('connection', function(socket) {
    console.log("User connected:", socket.id);

    // Listen for location from client
    socket.on('send-location', function(data) {
        io.emit('receive-location', { id: socket.id, ...data });
    });

    // Handle user disconnect
    socket.on('disconnect', function() {
        console.log("User disconnected:", socket.id);
        io.emit('user-disconnected', socket.id);
    });
});

// Route for home page
app.get("/", function(req, res) {
    res.render("index");
});

// Start server
server.listen(4000, () => {
    console.log("Server running on http://localhost:4000");
});
