// src/modelos/Pokemon.js
// CAMBIO: se reemplaza "poder" por imagen, hp, ataque, defensa
// para que coincida con el frontend y la base de datos nueva

const definePokemon = (sequelize, DataTypes) => {
    return sequelize.define('Pokemon', {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true
        },
        nombre: {
            type: DataTypes.STRING,
            allowNull: false,
            unique: 'nombre'
        },
        tipo: {
            type: DataTypes.STRING,
            allowNull: false
        },
        // ── NUEVOS CAMPOS (antes era solo "poder") ──
        imagen: {
            type: DataTypes.TEXT,       // URL de la imagen
            allowNull: false
        },
        hp: {
            type: DataTypes.INTEGER,
            allowNull: false,
            defaultValue: 50
        },
        ataque: {
            type: DataTypes.INTEGER,
            allowNull: false,
            defaultValue: 50
        },
        defensa: {
            type: DataTypes.INTEGER,
            allowNull: false,
            defaultValue: 50
        }
        // ────────────────────────────────────────────
    }, {
        tableName: 'pokemon',
        timestamps: true
    });
};

module.exports = definePokemon;
