import mysql from "mysql2/promise";

export const pool  = mysql.createPool ({
    host: "localhost",
    database: "db_sebastian_mazo_lovelace",
    port: "3306",
    user: "root",
    password: "Qwe.123*",
});

async function probarconexion () {
    try{
        const connection = await pool.getConnection();
        console.log('Conexion exitosa')
        connection.release();
    }catch (error) {
        console.error('Error al conectar', error.message)
    }
}

