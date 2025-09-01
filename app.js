const express = require('express');
const app = express();
const fs = require('fs');
const PORT = 8081;

app.get("/eventos", (req, res) => {
    try {
        const dados = fs.readFileSync("./db/exerc3.json", "utf-8"); //nome da constante data, do inglês, dados, substituida para sua tradução para evitar erros com a variável de data da aplicação
        const {data} = req.query;
        let eventos = JSON.parse(dados);

        if (data) {
            eventos = eventos.filter(
                evento => evento.data === data //Comparação de strings
            );
        }
        res.status(200).json(eventos);

    } catch (error) {
        res.status(500).json({ message: "Erro interno no servidor!" });
        console.error("Erro ao ler o arquivo JSON:", error);
    }
});

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});