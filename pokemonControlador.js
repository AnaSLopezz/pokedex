// src/controladores/pokemonControlador.js
// CAMBIO: se reemplaza "poder" por imagen, hp, ataque, defensa

const { Pokemon } = require('../baseDatos');

const registrarPokemon = async (req, res) => {
  try {
    // ── CAMBIO: antes era { nombre, tipo, poder } ──
    const { nombre, tipo, imagen, hp, ataque, defensa } = req.body;

    if (!nombre || !tipo || !imagen) {
      return res.status(400).json({ mensaje: 'nombre, tipo e imagen son obligatorios', resultado: null });
    }

    const pokemonExistente = await Pokemon.findOne({ where: { nombre } });
    if (pokemonExistente) {
      return res.status(400).json({ mensaje: 'El pokemon ya existe', resultado: null });
    }

    const nuevoPokemon = await Pokemon.create({
      nombre,
      tipo,
      imagen,
      hp:      hp      ?? 50,
      ataque:  ataque  ?? 50,
      defensa: defensa ?? 50
    });
    // ──────────────────────────────────────────────

    res.status(201).json({ mensaje: 'Pokemon creado', resultado: nuevoPokemon });
  } catch (error) {
    res.status(400).json({ mensaje: error.message, resultado: null });
  }
};

const listarPokemones = async (req, res) => {
  try {
    const pokemones = await Pokemon.findAll();
    // El frontend espera un array directo o { resultado: [...] }
    // Devolvemos el array directo para que el frontend lo lea sin cambios
    res.status(200).json(pokemones);
  } catch (error) {
    res.status(400).json({ mensaje: error.message, resultado: null });
  }
};

module.exports = {
    registrarPokemon,
    listarPokemones
};