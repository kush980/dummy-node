const express = require("express");
const app = express();
const PORT = process.env.PORT || 3000;
const listrouter = require("./routes/lists");

app.use("/", listrouter);

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
