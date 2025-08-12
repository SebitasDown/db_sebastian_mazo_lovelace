CREATE DATABASE db_sebastian_mazo_lovelace;
USE db_sebastian_mazo_lovelace;

CREATE TABLE clients (
	client_name VARCHAR (200) NOT NULL,
    identification_number INT PRIMARY KEY UNIQUE NOT NULL,
	address VARCHAR (100) NOT NULL,
	phone VARCHAR (100),
    email VARCHAR (150) UNIQUE NOT NULL
);


CREATE TABLE transactions (
	id_transaction VARCHAR (50) PRIMARY KEY UNIQUE NOT NULL,
    date_time_transaction DATETIME NOT NULL,
	transaction_amount DEC NOT NULL,
    transaction_status ENUM ('Pendiente', 'Fallida', 'Completada') NOT NULL,
    transaction_type ENUM ('Pago de Factura'),
    identification_number INT NOT NULL,
    
	FOREIGN KEY (identification_number) REFERENCES clients (identification_number)
);


CREATE TABLE bills (
	bill_number VARCHAR (50) PRIMARY KEY UNIQUE NOT NULL,
	platform_used ENUM ('Nequi', 'Daviplata'),
    billing_period DATE NOT NULL,
    invoiced_amount DEC NOT NULL,
	paid_amount DEC NOT NULL,
    
    id_transaction VARCHAR(50) NOT NULL,
    
	FOREIGN KEY (id_transaction) REFERENCES transactions (id_transaction)
);