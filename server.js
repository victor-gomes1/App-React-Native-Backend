const express = require("express");
const cors = require("cors");
const itemRoutes = require("./routes/itemRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/items", itemRoutes);

app.listen(3000, () => {
  console.log("✔ API rodando em http://localhost:3000");
});
