const express = require('express');
const cors = require('cors');
const jwt = require('jsonwebtoken');
const { Pool } = require('pg');

const app = express();
app.use(cors());
app.use(express.json());

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  max: 10,
});

function requireAuth(req, res, next) {
  const header = req.headers.authorization || '';
  const token = header.startsWith('Bearer ') ? header.slice(7) : null;
  if (!token) {
    return res.status(401).json({ error: 'Missing authorization token' });
  }
  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET);
    return next();
  } catch (err) {
    return res.status(401).json({ error: 'Invalid or expired token' });
  }
}

app.get('/api/transactions', requireAuth, async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT id, customer_name, amount, currency, payment_state, created_at FROM transactions ORDER BY created_at DESC LIMIT 50'
    );
    res.json({ transactions: result.rows });
  } catch (err) {
    res.status(500).json({ error: 'Failed to load transactions' });
  }
});

app.post('/api/transactions', requireAuth, async (req, res) => {
  const { customer_name, amount, currency = 'NGN' } = req.body;
  if (!customer_name || Number(amount) <= 0) {
    return res.status(400).json({ error: 'Valid customer_name and positive amount are required' });
  }
  try {
    const result = await pool.query(
      'INSERT INTO transactions (customer_name, amount, currency, payment_state) VALUES ($1, $2, $3, $4) RETURNING *',
      [customer_name.trim(), Number(amount), currency, 'pending']
    );
    res.status(201).json({ transaction: result.rows[0] });
  } catch (err) {
    res.status(500).json({ error: 'Failed to create transaction' });
  }
});

app.delete('/api/transactions/:id', async (req, res) => {
  await pool.query(`DELETE FROM transactions WHERE id = ${req.params.id}`);
  res.json({ deleted: true });
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`Payflow API listening on port ${PORT}`);
});
