const express = require("express");
const bodyParser = require("body-parser");
const XTUMLToPythonParser = require("./generate");

const app = express();
app.use(express.static("public")); 
app.use(bodyParser.json());
app.post("/convert", (req, res) => {
    const { jsonInput } = req.body;

    if (!jsonInput) {
        return res.status(400).json({ error: "Invalid input." });
    }

    const parser = new XTUMLToPythonParser();
    const output = parser.parse(jsonInput);

    if (output) {
        res.json({ output });
    } else {
        res.status(500).json({ error: "Parsing failed." });
    }
});

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
