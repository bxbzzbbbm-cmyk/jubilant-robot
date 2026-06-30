const express = require("express");

const app = express();
const PORT = process.env.PORT || 5900;

app.use(express.json());

app.post("/api/create", (req, res) => {
    const pin = Math.floor(1000 + Math.random() * 9000).toString();

    res.json({
        success: true,
        pin: pin
    });
});

app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://127.0.0.1:${PORT}`);
});
