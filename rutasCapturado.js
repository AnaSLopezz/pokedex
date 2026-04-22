const express = require('express');
const enrutador = express.Router();
const pokemonCapturado = require('../controladores/capturadoControlador');

enrutador.post('/capturar', pokemonCapturado.capturarPokemon);
enrutador.get('/listar', pokemonCapturado.listarPokemonesUsuario);  // ← quitar /:usuarioCedula

module.exports = enrutador;