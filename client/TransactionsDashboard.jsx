import React, { useEffect, useState } from 'react';

export default function TransactionsDashboard({ token }) {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function fetchTransactions() {
      try {
        setLoading(true);
        const res = await fetch('/api/transactions', {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (!res.ok) throw new Error('Could not load transactions');
        const data = await res.json();
        setTransactions(data.transactions || []);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchTransactions();
  }, [token]);

  if (loading) return <p>Loading transactions...</p>;
  if (error) return <p role="alert">{error}</p>;

  return (
    <section>
      <h2>Recent Transactions</h2>
      <table>
        <thead>
          <tr>
            <th>Customer</th>
            <th>Amount</th>
            <th>Status</th>
            <th>Date</th>
          </tr>
        </thead>
        <tbody>
          {transactions.map((tx) => (
            <tr key={tx.id}>
              <td>{tx.customer_name}</td>
              <td>
                {tx.currency} {Number(tx.amount).toLocaleString()}
              </td>
              <td>
                <span className={`badge badge-${tx.status}`}>
                  {tx.status.toUpperCase()}
                </span>
              </td>
              <td>{new Date(tx.created_at).toLocaleDateString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
