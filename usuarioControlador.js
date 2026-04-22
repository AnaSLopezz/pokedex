// src/controladores/usuarioControlador.js
// CAMBIOS:
//   - registrarUsuario: ahora guarda username + password (con bcrypt)
//   - se agrega loginUsuario (ruta nueva: POST /api/usuarios/login)
//   - se mantienen listarUsuarios, actualizarUsuario, borrarUsuario

const bcrypt = require('bcrypt');       // npm install bcrypt
const { Usuario } = require('../baseDatos/index');

// ── REGISTRAR ─────────────────────────────────────────────────
// POST /api/usuarios/registrar
// Body: { username, email, password }
const registrarUsuario = async (req, res) => {
  try {
    const { username, email, password } = req.body;

    if (!username || !email || !password) {
      return res.status(400).json({ mensaje: 'username, email y password son obligatorios', resultado: null });
    }
    if (password.length < 6) {
      return res.status(400).json({ mensaje: 'La contraseña debe tener al menos 6 caracteres', resultado: null });
    }

    const usuarioExistente = await Usuario.findOne({ where: { username } });
    if (usuarioExistente) {
      return res.status(400).json({ mensaje: 'El usuario ya existe', resultado: null });
    }

    // Encriptar contraseña
    const hash = await bcrypt.hash(password, 10);

    const nuevoUsuario = await Usuario.create({ username, email, password: hash });

    res.status(201).json({
      mensaje: 'Usuario creado',
      resultado: {
        id:       nuevoUsuario.id,
        username: nuevoUsuario.username,
        email:    nuevoUsuario.email
      }
    });
  } catch (error) {
    res.status(400).json({ mensaje: error.message, resultado: null });
  }
};

// ── LOGIN (NUEVO) ──────────────────────────────────────────────
// POST /api/usuarios/login
// Body: { username, password }
const loginUsuario = async (req, res) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(400).json({ mensaje: 'username y password son obligatorios', resultado: null });
    }

    const usuario = await Usuario.findOne({ where: { username } });
    if (!usuario) {
      return res.status(401).json({ mensaje: 'Credenciales incorrectas', resultado: null });
    }

    const coincide = await bcrypt.compare(password, usuario.password);
    if (!coincide) {
      return res.status(401).json({ mensaje: 'Credenciales incorrectas', resultado: null });
    }

    // Token simple (aleatorio). Para producción usa JWT.
    const token = require('crypto').randomBytes(32).toString('hex');

    res.status(200).json({
      mensaje: 'Login exitoso',
      id:       usuario.id,
      username: usuario.username,
      token
    });
  } catch (error) {
    res.status(500).json({ mensaje: error.message, resultado: null });
  }
};

// ── LISTAR (sin cambios) ───────────────────────────────────────
const listarUsuarios = async (req, res) => {
  try {
    const usuarios = await Usuario.findAll();
    res.status(200).json({ mensaje: 'Usuarios listados', resultado: usuarios });
  } catch (error) {
    res.status(500).json({ mensaje: error.message, resultado: null });
  }
};

// ── ACTUALIZAR (sin cambios funcionales) ──────────────────────
const actualizarUsuario = async (req, res) => {
  try {
    const { cedula } = req.params;
    const { email, nombre, edad } = req.body;
    const usuario = await Usuario.findByPk(cedula);
    if (!usuario) {
      return res.status(404).json({ mensaje: 'Usuario no encontrado', resultado: null });
    }
    await usuario.update({ email, nombre, edad });
    res.status(200).json({ mensaje: 'Usuario actualizado', resultado: usuario });
  } catch (error) {
    res.status(500).json({ mensaje: error.message, resultado: null });
  }
};

// ── BORRAR (sin cambios funcionales) ──────────────────────────
const borrarUsuario = async (req, res) => {
  try {
    const { cedula } = req.params;
    const usuario = await Usuario.findByPk(cedula);
    if (!usuario) {
      return res.status(404).json({ mensaje: 'Usuario no encontrado', resultado: null });
    }
    await usuario.destroy();
    res.status(200).json({ mensaje: 'Usuario eliminado', resultado: null });
  } catch (error) {
    res.status(500).json({ mensaje: error.message, resultado: null });
  }
};

module.exports = {
    registrarUsuario,
    loginUsuario,       // NUEVO
    listarUsuarios,
    actualizarUsuario,
    borrarUsuario
};