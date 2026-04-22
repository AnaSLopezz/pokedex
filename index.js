// src/baseDatos/index.js
// CAMBIO IMPORTANTE: se agregan las asociaciones entre modelos
// para que el include de Capturado → Pokemon funcione
//
// Reemplaza tu archivo index.js actual con este contenido
// (ajusta la ruta de sequelize y los datos de conexión si son diferentes)

const { Sequelize, DataTypes } = require('sequelize');

const sequelize = new Sequelize(
  process.env.DB_NAME     || 'pokedex_db',
  process.env.DB_USER     || 'root',
  process.env.DB_PASSWORD || '',
  {
    host:    process.env.DB_HOST || 'localhost',
    dialect: 'mysql',
    logging: false,   // ponlo en true si quieres ver las queries SQL
  }
);

// ── Importar modelos ──────────────────────────────────────────
const definePokemon          = require('../modelos/Pokemon');
const definePokemonCapturado = require('../modelos/PokemonCapturado');
const defineUsuario          = require('../modelos/Usuario');

const Pokemon   = definePokemon(sequelize, DataTypes);
const Capturado = definePokemonCapturado(sequelize, DataTypes);
const Usuario   = defineUsuario(sequelize, DataTypes);

// ── ASOCIACIONES (NUEVO) ──────────────────────────────────────
// Capturado pertenece a Pokemon → permite usar include: [{ model: Pokemon }]
Capturado.belongsTo(Pokemon, { foreignKey: 'pokemonId', as: 'pokemon' });
Pokemon.hasMany(Capturado,   { foreignKey: 'pokemonId', as: 'capturas' });

// Capturado pertenece a Usuario
Capturado.belongsTo(Usuario, { foreignKey: 'usuarioId', as: 'usuario' });
Usuario.hasMany(Capturado,   { foreignKey: 'usuarioId', as: 'capturas' });
// ─────────────────────────────────────────────────────────────

// Sincronizar modelos con la BD (alter:true actualiza sin borrar datos)
sequelize.sync({ alter: true })
  .then(() => console.log('Base de datos sincronizada'))
  .catch(err => console.error('Error al sincronizar BD:', err));

module.exports = { sequelize, Pokemon, Capturado, Usuario };
