const express = require('express');
const app = express();
const fs = require('fs');
const PORT = 8081;

app.get("/livros", (req, res) => {
    try {
        const data = fs.readFileSync("./db/exerc4.json", "utf-8"); //nome da constante data, do inglês, dados, substituida para sua tradução para evitar erros com a variável de data da aplicação
        const { titulo, autor, ano } = req.query;
        let livros = JSON.parse(data);

        if (titulo) {
            livros = livros.filter(
                livro => livro.titulo.toLowerCase()
                    .includes(titulo.toLowerCase()) //Comparação de strings
            );
        }

        if (autor) {
            livros = livros.filter(
                livro => livro.autor.toLowerCase()
                    .includes(autor.toLowerCase()) //Comparação de strings
            );
        }

        if (ano) {
            livros = livros.filter(
                livro => livro.ano == ano
            );
        }

        res.status(200).json(livros);

    } catch (error) {
        res.status(500).json({ message: "Erro interno no servidor!" });
        console.error("Erro ao ler o arquivo JSON:", error);
    }
});

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});