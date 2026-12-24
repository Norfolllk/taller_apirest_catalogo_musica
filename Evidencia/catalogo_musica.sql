-- Database: catalogo_musica

-- DROP DATABASE IF EXISTS catalogo_musica;

CREATE DATABASE catalogo_musica
    WITH
    OWNER = postgres
    ENCODING = 'UTF8'
    LC_COLLATE = 'Spanish_Spain.1252'
    LC_CTYPE = 'Spanish_Spain.1252'
    LOCALE_PROVIDER = 'libc'
    TABLESPACE = pg_default
    CONNECTION LIMIT = -1
    IS_TEMPLATE = False;


-- Todos los álbumes
SELECT * FROM "Album" ORDER BY id;

-- Todas las canciones
SELECT * FROM "Cancion" ORDER BY id;

-- Canciones con su álbum
SELECT c.id, c.titulo, c.duracion, c."albumId",
       a.titulo AS album, a.artista
FROM "Cancion" c
JOIN "Album" a ON a.id = c."albumId"
ORDER BY c.id;