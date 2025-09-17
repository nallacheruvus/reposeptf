var static = require("node-static");
var http = require("http");

var file = new static.Server("./public");

var server = http.createServer((req, res) => {
    req.addListener('end', () => {
        file.serve(req, res);
    }).resume();
});
server.listen(3000, () => {
    console.log("Server static is ready");
});
