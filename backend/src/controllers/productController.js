import db from '../config/database.js';

export const deleteProduct = (req, res) => {
  const productId = req.params.id;
  
  // Delete related stock records first
  db.run('DELETE FROM stock WHERE product_id = ?', [productId], (err) => {
    // Delete related order items
    db.run('DELETE FROM order_items WHERE product_id = ?', [productId], (err) => {
      // Delete related transactions
      db.run('DELETE FROM transactions WHERE product_id = ?', [productId], (err) => {
        // Finally delete the product
        db.run('DELETE FROM products WHERE id = ?', [productId], function(err) {
          if (err) return res.status(500).json({ error: 'Failed to delete product' });
          if (this.changes === 0) return res.status(404).json({ error: 'Product not found' });
          res.json({ message: 'Product deleted successfully' });
        });
      });
    });
  });
};
