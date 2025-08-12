import fs from 'fs';
import path from 'path';
import csv from 'csv-parser';
import  { pool } from '../conexion_db.js'


export async function LoadClients () {
    console.log('Starning...');

    const rutaArchivo = path.resolve(process.cwd(), 'server/data/Clients.csv');
    console.log('File path', rutaArchivo);
    const Clients = []
    
    return new Promise((resolve, rejects) =>{
        console.log('Reading file...');
        fs.createReadStream(rutaArchivo)
            .pipe(csv())
            .on("data", (Row) => {
                try{
                    console.log('Processing row', Row)
                    Clients.push([
                        Row.client_name.trim(),
                        Row.identification_number,
                        Row.address,
                        Row.phone,
                        Row.email
                    ])

                }catch (error){
                    console.error('Error processing Rows', error.monthsage)
                }
            })

            .on("end", async () => {
                console.log('CSV read', Clients.length);
                try {
                    const insert = `INSERT IGNORE INTO clients (client_name, identification_number, address, phone, email) VALUES ?`;
                    const [result] = await pool.query(insert, [Clients]);
                    console.log(`Excellent they were inserted : ${result.affectedRows} Clients`);
                    resolve()
                }catch(error) {
                    console.log ('Error inserting Clients', error.message)
                }
            })
    })

}

LoadClients();
