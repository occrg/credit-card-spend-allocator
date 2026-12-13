import express from 'express';
const app = express();

import pg from 'pg'
const { Pool } = pg 

import csv from 'csv-parser';
import fs from 'fs';

const DATABASE_NAME = "credit_card_spend_allocator";

const pool = new Pool({
  user: process.env.DATABASE_USER,
  password: process.env.DATABASE_USER_PASSWORD,
  host: process.env.DATABASE_HOST,
  port: process.env.DATABASE_PORT,
  database: DATABASE_NAME
});

pool.on('error', (err, client) => {
  console.error('Unexpected error on idle client', err)
  process.exit(-1)
});

app.get('/', (req, res) => {
  res.statusCode = 200;
  res.setHeader('Content-Type', 'text/html');
  res.end(`
    <form action="" method="post">
      <button name="upload" value="upvote">Upload bank statement</button>
    </form>
  `);
});

app.post('/', async (req, res) => {
  const results = [];

  const client = await pool.connect();

  const stream = fs.createReadStream('activity.csv').pipe(csv());
  for await (const data of stream) {
    const dateItems = data.Date.split("/");
    await client.query(`INSERT INTO spend_transactions (transaction_date, transaction_id, description, address, 
      amount, created_date, updated_date) VALUES ($1, $2, $3, $4, $5, now(), now());`, 
      ["".concat(dateItems[2], "-", dateItems[1], "-", dateItems[0]), data.Reference, data.Description, 
      "".concat(data.Address, ", ", data.Postcode, ", ", data.Country), data.Amount]);
  }

  const spendTransactionsRes = await client.query("SELECT * FROM spend_transactions");
  console.log(spendTransactionsRes.rows);

  await client.end()

  res.statusCode = 200;
  res.setHeader('Content-Type', 'text/html');
  res.end(`
    <h1>Done!</h1>
  `);
});

app.listen(3000, () => {
  console.log('Server listening on port 3000');
});


 
