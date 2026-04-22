-- ══════════════════════════════════════════════════════════════
--  POKÉDEX — Base de datos MySQL para XAMPP
--  Importar en: phpMyAdmin > Nueva base de datos > Importar
-- ══════════════════════════════════════════════════════════════

CREATE DATABASE IF NOT EXISTS pokedex_db
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE pokedex_db;

-- ──────────────────────────────────────────────────────────────
--  TABLA: usuarios
-- ──────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS usuarios (
  id         INT          NOT NULL AUTO_INCREMENT PRIMARY KEY,
  username   VARCHAR(50)  NOT NULL UNIQUE,
  email      VARCHAR(100) NOT NULL UNIQUE,
  password   VARCHAR(255) NOT NULL,          -- guardado con password_hash()
  created_at TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ──────────────────────────────────────────────────────────────
--  TABLA: pokemon
-- ──────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS pokemon (
  id         INT          NOT NULL AUTO_INCREMENT PRIMARY KEY,
  nombre     VARCHAR(100) NOT NULL,
  tipo       VARCHAR(50)  NOT NULL,
  imagen     TEXT         NOT NULL,          -- URL de la imagen
  hp         INT          NOT NULL DEFAULT 50,
  ataque     INT          NOT NULL DEFAULT 50,
  defensa    INT          NOT NULL DEFAULT 50,
  created_at TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ──────────────────────────────────────────────────────────────
--  TABLA: capturas  (usuario ↔ pokemon, muchos a muchos)
-- ──────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS capturas (
  id           INT       NOT NULL AUTO_INCREMENT PRIMARY KEY,
  usuario_id   INT       NOT NULL,
  pokemon_id   INT       NOT NULL,
  captured_at  TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  UNIQUE KEY uq_captura (usuario_id, pokemon_id),   -- un usuario no puede capturar el mismo dos veces
  CONSTRAINT fk_cap_usuario FOREIGN KEY (usuario_id) REFERENCES usuarios(id) ON DELETE CASCADE,
  CONSTRAINT fk_cap_pokemon FOREIGN KEY (pokemon_id) REFERENCES pokemon(id)  ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ──────────────────────────────────────────────────────────────
--  DATOS DE EJEMPLO (opcional — puedes borrar este bloque)
-- ──────────────────────────────────────────────────────────────
INSERT INTO pokemon (nombre, tipo, imagen, hp, ataque, defensa) VALUES
('Bulbasaur',  'grass',    'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/1.png',   45, 49, 49),
('Charmander', 'fire',     'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/4.png',   39, 52, 43),
('Squirtle',   'water',    'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/7.png',   44, 48, 65),
('Pikachu',    'electric', 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/25.png',  35, 55, 40),
('Gengar',     'ghost',    'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/94.png',  60, 65, 60),
('Mewtwo',     'psychic',  'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/150.png', 106,110, 90);
