-- Vista para consultar las notas con el nombre y correo de su autor
CREATE OR REPLACE VIEW "notas_con_autor" AS
SELECT n.id,
       n.titulo,
       n.contenido,
       u.nombre AS autor,
       u.correo,
       n.creada_en
FROM "notas" n
LEFT JOIN "usuarios" u ON u.id = n.usuario_id;
