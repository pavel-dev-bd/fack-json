const jsonServer = require("json-server");
const db = require("./db.js");

const server = jsonServer.create();
const router = jsonServer.router(db);
const middleware = jsonServer.defaults();

const PORT = process.env.PORT || 5000;
server.use(middleware);
server.use(router);

server.listen(PORT, () => {
  console.log(`server is running ${PORT}`);
});
