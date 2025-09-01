const express = require('express');
const app = express();
const fs = require('fs');
const PORT = 8081;

app.get("/usuarios", (req, res) => {
    try {
        const data = fs.readFileSync("./db/exerc1.json", "utf-8");
        const {nome} = req.query;
        let usuarios = JSON.parse(data);

        if (nome) {
            usuarios = usuarios.filter(
                usuario => usuario.nome.toLowerCase() //para ignorar maisculas/minusculas convertemos os elementos todos para minusculos
                .includes(nome.toLowerCase())
            );
        }
        res.status(200).json(usuarios);

    } catch (error) {
        res.status(500).json({ message: "Erro interno no servidor!" });
        console.error("Erro ao ler o arquivo JSON:", error);
    }
});

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});