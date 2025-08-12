import fs from 'fs';
import path from 'path';
import csv from 'csv-parser';
import  { pool } from '../conexion_db.js'


export async function LoadBills () {
    console.log('Starning...');

    const rutaArchivo = path.resolve(process.cwd(), 'server/data/Bills.csv');
    console.log('File path', rutaArchivo);
    const bills = []
    
    return new Promise((resolve, rejects) =>{
        console.log('Reading file...');
        fs.createReadStream(rutaArchivo)
            .pipe(csv())
            .on("data", (Row) => {
                try{
                    console.log('Processing row', Row)
                    bills.push([
                        Row.bill_number,
                        Row.platform_used,
                        Row.belling_period,
                        Row.invoiced_amount,
                        Row.paid_amount,
                        Row.id_transaction
                    ])

                }catch (error){
                    console.error('Error processing Rows', error.message)
                }
            })

            .on("end", async () => {
                console.log('CSV read', bills.length);
                try {
                    const insert = `INSERT IGNORE INTO bills (bill_number, platform_used, billing_period, invoiced_amount,paid_amount, id_transaction ) VALUES ?`;
                    const [result] = await pool.query(insert, [bills]);
                    console.log(`Excellent they were inserted : ${result.affectedRows} bills`);
                    resolve()
                }catch(error) {
                    console.log ('Error inserting bills', error.message)
                }
            })
    })

}
