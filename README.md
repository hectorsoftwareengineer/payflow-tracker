# Payflow Tracker

A lightweight React + Express + PostgreSQL transaction dashboard for viewing, filtering, and recording customer payments.

## Project Structure

- `server/schema.sql` — PostgreSQL schema for `transactions`
- `server/index.js` — Express REST API (`GET /api/transactions`, `POST /api/transactions`)
- `client/TransactionsDashboard.jsx` — React transaction table with status badges and total volume summary

## Running Locally

```bash
npm install
npm run server
```
