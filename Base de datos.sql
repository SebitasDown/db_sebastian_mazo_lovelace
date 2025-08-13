CREATE DATABASE db_sebastian_mazo_lovelace;
USE db_sebastian_mazo_lovelace;
CREATE TABLE clients (
    client_name VARCHAR(200) NOT NULL,
    identification_number INT PRIMARY KEY NOT NULL,
    address VARCHAR(100) NOT NULL,
    phone VARCHAR(100),
    email VARCHAR(150) UNIQUE NOT NULL
);
CREATE TABLE transactions (
    id_transaction VARCHAR(50) PRIMARY KEY NOT NULL,
    date_time_transaction DATETIME NOT NULL,
    transaction_amount DECIMAL(12,2) NOT NULL,
    transaction_status VARCHAR(50) NOT NULL,
    transaction_type VARCHAR(50),
    identification_number INT NOT NULL,
    
    FOREIGN KEY (identification_number) REFERENCES clients (identification_number)
);
CREATE TABLE bills (
    bill_number VARCHAR(50) PRIMARY KEY NOT NULL,
    platform_used VARCHAR(100) NOT NULL,
    billing_period DATE NOT NULL,
    invoiced_amount DECIMAL(12,2) NOT NULL,
    paid_amount DECIMAL(12,2) NOT NULL,
    id_transaction VARCHAR(50) NOT NULL,
    
    FOREIGN KEY (id_transaction) REFERENCES transactions (id_transaction)
);

SELECT * FROM bills; 
SELECT * FROM clients;
SELECT * FROM transactions;
DROP TABLE clients;
DROP TABLE bills;
DROP TABLE transactions;





SELECT 
bills.bill_number,
bills.paid_amount,
clients.client_name,
transactions.transaction_amount
FROM bills
JOIN transactions  ON transactions.id_transaction = bills.id_transaction
JOIN clients ON clients.identification_number = transactions.identification_number;

