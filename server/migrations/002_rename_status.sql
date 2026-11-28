-- Rename status column to payment_state for settlement tracking
ALTER TABLE transactions RENAME COLUMN status TO payment_state;
