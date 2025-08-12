import express from "express";
import { pool } from "./conexion_db.js"

const app = express();
app.use(express.json())

app.get("/", async (req, res) => {
    res.send("servidor online")
})
// This is clients CRUD

// GET 
app.get("/clients", async (req, res) => {
    try {
        const [rows] = await pool.query("SELECT * FROM clients");
        res.json(rows);
    } catch (error) {
        res.json({ mensaje: "Error getting clients", error: error.message });
    }
});

//GET with ID

app.get("/clients/:id", async (req, res) => {
    try {
        const [rows] = await pool.query("SELECT * FROM clients WHERE identification_number = ?", [req.params.id]);
        res.json(rows);
    } catch (error) {
        res.json({ mensaje: "Error al obtener el usuario", error: error.message });
    }
});


//POST

app.post("/clients", async (req, res) => {
    try {
        const { client_name, identification_number, address, phone, email } = req.body;
        const [result] = await pool.query(
            "INSERT INTO clients (client_name, identification_number, address, phone, email) VALUES (?, ?, ?, ?, ?)",
            [client_name, identification_number, address, phone, email]
        );
        res.json({ mensaje: "Client created successfully", identification_number: result.insertId });
    } catch (error) {
        res.json({ mensaje: "Error al crear usuario", error: error.message });
    }
});


//PUT

app.put("/clients/:id", async (req, res) => {
    try {
        const { client_name, identification_number, address, phone, email } = req.body;
        const [result] = await pool.query(
            "UPDATE clients SET client_name = ?, identification_number = ?, address = ?, phone = ?, email = ? WHERE identification_number = ?",
            [client_name, identification_number, address, phone, email, req.params.id]
        );
        res.json({ mensaje: "Client updated successfully", info: result });
    } catch (error) {
        res.json({ mensaje: "Error updating", error: error.message });
    }
});


//DELETE

app.delete("/clients/:id", async (req, res) => {
    try {
        const [result] = await pool.query("DELETE FROM clients WHERE identification_number = ?", [req.params.id]);
        res.json({ mensaje: "removed successfully", info: result });
    } catch (error) {
        res.json({ mensaje: "DELTE error", error: error.message });
    }
});


//Advanced query

//1. Total paid by each client
app.get("/paid", async (req, res) => {
    try {
        const [rows] = await pool.query(`
    SELECT 
        clients.client_name,
        bills.paid_amount
        FROM bills
    JOIN transactions  ON transactions.id_transaction = bills.id_transaction
    JOIN clients ON clients.identification_number = transactions.identification_number;
    `);
        res.json(rows);
    } catch (error) {
        res.json({ message: "Error getting them", error: error.message });
    }
});


// 2. Outstanding invoices with customer and associated transaction information
app.get("/bill/:paid", async (req, res) => {
    try {
        const [rows] = await pool.query(`
    SELECT 
        bills.bill_number,
        bills.paid_amount,
        clients.client_name,
        transactions.transaction_amount
        FROM bills
        JOIN transactions  ON transactions.id_transaction = bills.id_transaction
        JOIN clients ON clients.identification_number = transactions.identification_number
    WHERE paid_amount = ?
    `, [req.params.paid]);
        res.json(rows);
    } catch (error) {
        res.json({ message: "Error getting them", error: error.message });
    }
});




//3. List of transactions by platform
app.get("/accions", async (req, res) => {
    try {
        const [rows] = await pool.query(`
    SELECT 
        clients.client_name AS NAME,
        bills.bill_number AS BILL,
        bills.platform_used
        FROM bills
    JOIN transactions  ON transactions.id_transaction = bills.id_transaction
    JOIN clients ON clients.identification_number = transactions.identification_number
    `);
        res.json(rows);
    } catch (error) {
        res.json({ message: "Error getting them", error: error.message });
    }
});
//iD
app.get("/accions/:platform", async (req, res) => {
    try {
        const [rows] = await pool.query(`
    SELECT 
        clients.client_name AS NAME,
        bills.bill_number AS BILL,
        bills.platform_used
        FROM bills
    JOIN transactions  ON transactions.id_transaction = bills.id_transaction
    JOIN clients ON clients.identification_number = transactions.identification_number
    WHERE platform_used = ?
    `, [req.params.platform]);
        res.json(rows);
    } catch (error) {
        res.json({ message: "Error getting them", error: error.message });
    }
});

app.listen(3000, () => {
        console.log("Servidor corriendo en http://localhost:3000")
});