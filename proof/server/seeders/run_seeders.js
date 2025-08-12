import { LoadBills } from "../seeders/load_bills.js";
import { LoadClients } from "../seeders/load_clients.js";
import { LoadTransactions } from "../seeders/load_transactions.js";
console.log('Corriendo seeders...');

(async () => {
    try {
        

        await LoadClients()
        await LoadTransactions();
        await LoadBills();

        console.log('Todos los seeders estan listos y cargados')
    }catch(error){
        console.error('Error al ejecutar los seeders', error.menssage)
    } finally{
        process.exit();
    }
})

();