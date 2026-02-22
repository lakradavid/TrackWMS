# Quick API Test

## Test if backend is running:

Open your browser and go to:
```
http://localhost:5000/api/health
```

You should see:
```json
{
  "status": "ok",
  "message": "WMS API is running",
  "timestamp": "2024-..."
}
```

## Test Users API:

### Step 1: Login and get token

Open browser console (F12) and run:

```javascript
fetch('http://localhost:5000/api/auth/login', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ username: 'superadmin', password: 'admin123' })
})
.then(r => r.json())
.then(data => {
  console.log('Token:', data.token);
  localStorage.setItem('token', data.token);
});
```

### Step 2: Fetch users

```javascript
const token = localStorage.getItem('token');
fetch('http://localhost:5000/api/users', {
  headers: { 'Authorization': `Bearer ${token}` }
})
.then(r => r.json())
.then(data => console.log('Users:', data));
```

## Expected Result:

You should see an array with 2 users:
```json
[
  {
    "id": 1,
    "username": "superadmin",
    "role": "superadmin",
    "warehouse_id": null,
    "created_at": "..."
  },
  {
    "id": 2,
    "username": "David22",
    "role": "user",
    "warehouse_id": null,
    "created_at": "..."
  }
]
```

## If you get errors:

- **Network Error**: Backend not running → Start with `cd backend && npm start`
- **401 Unauthorized**: Token invalid → Login again
- **403 Forbidden**: Not superadmin → Check your user role
- **CORS Error**: Check backend CORS configuration
