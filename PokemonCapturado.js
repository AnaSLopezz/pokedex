// src/modelos/PokemonCapturado.js
// CAMBIO: usuarioCedula → usuarioId (INT) para que coincida con
// la tabla "usuarios" que ahora usa id autoincremental como PK

const definePokemonCapturado = (sequelize, DataTypes) => {
  return sequelize.define('PokemonCapturado', {
      id: {
          type: DataTypes.INTEGER,
          primaryKey: true,
          autoIncrement: true
      },
      pokemonId: {
          type: DataTypes.INTEGER,
          allowNull: false,
          references: {
              model: 'pokemon',
              key: 'id'
          }
      },
      // ── CAMBIO: antes era usuarioCedula (STRING) ──
      usuarioId: {
          type: DataTypes.INTEGER,
          allowNull: false,
          references: {
              model: 'usuarios',   // nombre de tabla actualizado
              key: 'id'
          }
      }
      // ─────────────────────────────────────────────
  }, {
      tableName: 'capturas',       // CAMBIO: antes "pokemoncapturado"
      timestamps: true,
  });
};

module.exports = definePokemonCapturado;
