const express = require('express');
const app = express();
const port = 3000;

// Endpoint principal con tus datos
app.get('/', (req, res) => {
    res.send({
        nombre: "Alejandro",
        apellido: "García",
        codigo_estudiantil: "GT22-I04-001"
    });
});

// Endpoint de healthcheck
app.get('/health', (req, res) => {
    res.send({ status: 'OK' });
});

// Iniciar servidor
app.listen(port, () => {
    console.log(`Servidor corriendo en http://localhost:${port}`);
});
