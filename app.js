const express = require('express');
const app = express();
const fs = require('fs');
const path = require('path'); 
const PORT = 8081;

app.get("/produtos/:pagina", (req, res) => {
    try {
        const dbPath = path.join(__dirname, 'db', 'exerc5.json');
        const data = fs.readFileSync(dbPath, "utf-8");

        let todosProdutos = JSON.parse(data).produtos;
        
        let pagina = parseInt(req.params.pagina); 

        if (isNaN(pagina) || pagina < 1) {
            return res.status(400).send("Número da página inválido.");
        }

        let produtosPaginados;

        if (pagina === 1) {
            produtosPaginados = todosProdutos.slice(0, 10);
        } else if (pagina === 2) {
            produtosPaginados = todosProdutos.slice(10, 20);
        } else if (pagina === 3) {
            produtosPaginados = todosProdutos.slice(20, 30);
        } else {
            return res.status(404).send(`A página ${pagina} não existe.`);
        }

        res.status(200).json(produtosPaginados);

    } catch (error) {
        console.error("Erro ao processar a requisição:", error);
        res.status(500).json({ message: "Erro interno no servidor!" });
    }
});

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
    console.log(`Teste acessando: http://localhost:${PORT}/produtos/2`);
});