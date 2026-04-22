// src/modelos/Usuario.js
// CAMBIO: la tabla ahora se llama "usuarios" y usa id autoincremental
// como PK. Se agrega "username" y "password" para el login del frontend.
// Se mantiene "email" y "nombre" como estaban.

const defineUsuario = (sequelize, DataTypes) => {
    return sequelize.define('Usuario', {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true
        },
        // ── NUEVO ──
        username: {
            type: DataTypes.STRING(50),
            allowNull: false,
            unique: true
        },
        // ───────────
        email: {
            type: DataTypes.STRING(100),
            allowNull: false,
            unique: true
        },
        // ── NUEVO ──
        password: {
            type: DataTypes.STRING(255),
            allowNull: false
        },
        // ───────────
        // "nombre" y "edad" los puedes dejar si los necesitas en otro lado,
        // pero el frontend no los usa. Los comento para que no rompan nada:
        // nombre: { type: DataTypes.STRING, allowNull: true },
        // edad:   { type: DataTypes.INTEGER, allowNull: true }
    }, {
        tableName: 'usuarios',   // CAMBIO: antes era 'usuario'
        timestamps: true
    });
};

module.exports = defineUsuario;