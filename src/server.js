require('dotenv').config();
const http = require("http");
const app = require("./app");

const sequilize = require("./config/database");
const server = http.createServer(app);

const PORT = process.env.PORT || 3000;

sequilize
  .authenticate()
  .then(() => {
    server.listen(PORT, () => {
        console.log(`Server is running on port ${PORT}`);
      });
    console.log("Database connection established successfully.");
  })
  .catch((err) => {
    console.error("Unable to connect to the database:", err);
  });




  