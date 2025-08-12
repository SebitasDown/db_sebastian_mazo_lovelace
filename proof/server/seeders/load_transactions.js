import fs from 'fs';
import path from 'path';
import csv from 'csv-parser';
import  { pool } from '../conexion_db.js'


export async function LoadTransactions () {
    console.log('Starning...');

    const rutaArchivo = path.resolve(process.cwd(), 'server/data/Transactions.csv');
    console.log('File path', rutaArchivo);
    const Transactions = []
    
    return new Promise((resolve, rejects) =>{
        console.log('Reading file...');
        fs.createReadStream(rutaArchivo)
            .pipe(csv())
            .on("data", (Row) => {
                try{
                    console.log('Processing row', Row)
                    Transactions.push([
                        Row.id_transaction,
                        Row.date_time_transaction,
                        Row.transaction_amount,
                        Row.transaction_status,
                        Row.transaction_type,
                        Row.identification_number
                    ])

                }catch (error){
                    console.error('Error processing Rows', error.monthsage)
                }
            })

            .on("end", async () => {
                console.log('CSV read', Transactions.length);
                try {
                    const insert = `INSERT IGNORE INTO transactions (id_transaction, date_time_transaction, transaction_amount, transaction_status, transaction_type, identification_number) VALUES ?`;
                    const [result] = await pool.query(insert, [Transactions]);
                    console.log(`Excellent they were inserted : ${result.affectedRows} Transactions`);
                    resolve()
                }catch(error) {
                    console.log ('Error inserting Transactions', error.message)
                }
            })
    })

}

