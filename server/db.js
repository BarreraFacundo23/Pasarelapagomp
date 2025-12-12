import mysql from 'mysql2/promise';

// Configura la conexión
const pool = mysql.createPool({
    host: 'localhost',      // Cambia según tu configuración
    port: 3306,
    user: 'root',           // Usuario de tu base de datos
    password: 'admin',           // Contraseña del usuario
    database: 'padel' // Nombre de la base de datos
});

export default pool;
