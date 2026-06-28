const express = require("express");
const app = express();
const cors = require("cors");
const routes = require("./routes/index");
require("./config/db").connect();

app.use(
  cors({
    origin: "http://localhost:5173",
  }),
);
app.use(express.json());

app.use("/api", routes);

const PORT = 5000;
app.listen(PORT, () => {
  console.log("Server is running on PORT: " + PORT);
});
