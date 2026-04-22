const express = require('express');
const enrutador = express.Router();
const usuarioControlador = require('../controladores/usuarioControlador');

enrutador.post('/registrar', usuarioControlador.registrarUsuario);
enrutador.post('/login', usuarioControlador.loginUsuario);
enrutador.get('/listar', usuarioControlador.listarUsuarios);
enrutador.put('/actualizar/:cedula', usuarioControlador.actualizarUsuario);
enrutador.delete('/borrar/:cedula', usuarioControlador.borrarUsuario);

module.exports = enrutador;