insert into categorias_costos (nombre) values
('Mano de obra'), ('Materiales'), ('Subcontratos'), ('Equipos'), ('Gastos generales')
on conflict (nombre) do nothing;

insert into clientes (nombre, tipo, cuit, telefono, email) values
('San Francisco', 'empresa', '30-00000000-1', '2640000000', 'admin@sanfrancisco.com'),
('La Estrella', 'empresa', '30-00000000-2', '2640000001', 'obras@laestrella.com')
on conflict do nothing;
