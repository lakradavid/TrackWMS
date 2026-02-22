import db from '../config/database.js';

export const getAllUsers = (req, res) => {
  console.log('getAllUsers called by user:', req.user);
  db.all(
    'SELECT id, username, role, warehouse_id, created_at FROM users ORDER BY created_at DESC', 
    [], 
    (err, users) => {
      if (err) {
        console.error('Database error:', err);
        return res.status(500).json({ error: 'Failed to fetch users' });
      }
      console.log('Users found:', users.length);
      res.json(users);
    }
  );
};

export const getUserById = (req, res) => {
  db.get(
    'SELECT id, username, role, warehouse_id, created_at FROM users WHERE id = ?', 
    [req.params.id], 
    (err, user) => {
      if (err) return res.status(500).json({ error: 'Failed to fetch user' });
      if (!user) return res.status(404).json({ error: 'User not found' });
      res.json(user);
    }
  );
};

export const updateUser = (req, res) => {
  const { role, warehouse_id } = req.body;
  
  db.run(
    'UPDATE users SET role = ?, warehouse_id = ? WHERE id = ?',
    [role, warehouse_id || null, req.params.id],
    function(err) {
      if (err) return res.status(500).json({ error: 'Failed to update user' });
      if (this.changes === 0) return res.status(404).json({ error: 'User not found' });
      res.json({ message: 'User updated successfully' });
    }
  );
};

export const deleteUser = (req, res) => {
  // Prevent deleting yourself
  if (parseInt(req.params.id) === req.user.id) {
    return res.status(400).json({ error: 'Cannot delete your own account' });
  }

  db.run('DELETE FROM users WHERE id = ?', [req.params.id], function(err) {
    if (err) return res.status(500).json({ error: 'Failed to delete user' });
    if (this.changes === 0) return res.status(404).json({ error: 'User not found' });
    res.json({ message: 'User deleted successfully' });
  });
};
