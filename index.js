let express = require('express');
let socket = require('socket.io');

let app = express();

let server = app.listen(3000, () => {
    console.log('Project is running on localhost:3000');
});

app.get("/", (res, req) => {
    req.sendFile(__dirname + "/public/index.html");
});

let io = socket(server);
io.on('connection', (socket) => {
    console.log('socket connection connected! ID: ' + socket.id);
    socket.on('chat', (data) => {
        io.sockets.emit("chat", data);
    });
})