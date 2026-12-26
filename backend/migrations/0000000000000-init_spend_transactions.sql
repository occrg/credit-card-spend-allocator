-- Up Migration
CREATE TABLE spend_transactions (
  id SERIAL PRIMARY KEY,
  transaction_date DATE,
  transaction_id VARCHAR(30),
  description VARCHAR (255),
  address VARCHAR (255),
  amount DECIMAL (8, 2),
  created_date TIMESTAMP,
  updated_date TIMESTAMP
);

-- Down Migration
DROP TABLE spend_transactions;