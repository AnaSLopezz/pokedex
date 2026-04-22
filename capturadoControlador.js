// src/controladores/capturadoControlador.js
// CAMBIO: se reemplaza usuarioCedula por usuarioId (INT)
// y la ruta de listar ahora recibe ?usuario_id= en vez de /:usuarioCedula

const { Capturado, Pokemon } = require('../baseDatos');

// POST /api/captura/capturar
// Body: { pokemonId, userId }
const capturarPokemon = async (req, res) => {
  try {
    // ── CAMBIO: antes era req.body directo sin validar ──
    const { pokemonId, userId } = req.body;

    if (!pokemonId || !userId) {
      return res.status(400).json({ mensaje: 'pokemonId y userId son obligatorios', resultado: null });
    }

    const capturado = await Capturado.create({
      pokemonId,
      usuarioId: userId   // CAMBIO: campo renombrado
    });
    // ────────────────────────────────────────────────────

    res.status(201).json({ mensaje: 'Pokemon capturado', resultado: capturado });
  } catch (error) {
    // Código 23000 = captura duplicada (UNIQUE KEY)
    if (error.name === 'SequelizeUniqueConstraintError') {
      return res.status(409).json({ mensaje: 'Ya capturaste este Pokémon', resultado: null });
    }
    res.status(400).json({ mensaje: error.message, resultado: null });
  }
};

// GET /api/captura/listar?usuario_id=X
// El frontend envía: /api/captura/listar?usuario_id=1
const listarPokemonesUsuario = async (req, res) => {
  try {
    // ── CAMBIO: antes era req.params.usuarioCedula ──
    const usuarioId = req.query.usuario_id;

    if (!usuarioId) {
      return res.status(400).json({ mensaje: 'usuario_id es obligatorio', resultado: null });
    }

    const pokemones = await Capturado.findAll({
      where: { usuarioId },
      // Incluir los datos del pokémon en la respuesta
      include: [{
        model: Pokemon,
        as: 'pokemon'   // necesitas definir la asociación en baseDatos/index.js
      }]
    });
    // ────────────────────────────────────────────────

    // Devolver el array directo para que el frontend lo lea fácilmente
    const resultado = pokemones.map(c => ({
      id:      c.pokemon?.id,
      nombre:  c.pokemon?.nombre,
      tipo:    c.pokemon?.tipo,
      imagen:  c.pokemon?.imagen,
      hp:      c.pokemon?.hp,
      ataque:  c.pokemon?.ataque,
      defensa: c.pokemon?.defensa,
    }));

    res.status(200).json(resultado);
  } catch (error) {
    res.status(400).json({ mensaje: error.message, resultado: null });
  }
};

module.exports = {
    capturarPokemon,
    listarPokemonesUsuario
};
