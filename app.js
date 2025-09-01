const express = require('express');
const app = express();
const fs = require('fs');
const PORT = 8081;

app.get("/usuarios", (req, res) => {
    try {
        // Ler o arquivo JSON
        const data = fs.readFileSync("./db/exerc1.json", "utf-8");
        let usuarios = JSON.parse(data);
        res.status(200).json(usuarios);

    } catch (error) {
        res.status(500).json({ message: "Erro interno no servidor!" });
        console.error("Erro ao ler o arquivo JSON:", error);
    }
});

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});