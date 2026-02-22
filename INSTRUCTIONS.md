# Warehouse Management System - Setup Instructions

## Issue: Users not showing in SuperAdmin panel

The users ARE in the database (verified), but the frontend can't fetch them.

## Solution Steps:

### 1. Make sure the backend server is running:

```bash
cd backend
npm start
```

You should see:
```
Server running on port 5000
Default superadmin created: username=superadmin, password=admin123
```

### 2. Make sure the frontend is running:

```bash
cd frontend
npm run dev
```

You should see:
```
VITE v5.x.x  ready in xxx ms
➜  Local:   http://localhost:3000/
```

### 3. Check browser console for errors:

1. Open browser DevTools (F12)
2. Go to Console tab
3. Navigate to Users page
4. Look for any error messages

Common errors:
- **Network Error**: Backend not running
- **401 Unauthorized**: Token expired, login again
- **403 Forbidden**: User doesn't have superadmin role
- **CORS Error**: Backend CORS not configured

### 4. Test the API directly:

Open a new terminal and test:

```bash
# Get your token first (login)
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d "{\"username\":\"superadmin\",\"password\":\"admin123\"}"

# Copy the token from response, then:
curl http://localhost:5000/api/users \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

### 5. If still not working:

1. **Restart both servers** (backend and frontend)
2. **Clear browser cache** and localStorage
3. **Login again** as superadmin
4. **Check the Network tab** in DevTools to see the actual API response

### 6. Verify database has users:

```bash
cd backend
node test-users.js
```

Should show all users in database.

## Current Database Status:

✅ Database exists: `backend/wms.db`
✅ Users table created
✅ Users in database:
  - ID: 1, Username: superadmin, Role: superadmin
  - ID: 2, Username: David22, Role: user

## API Endpoint:

- **GET** `/api/users` - Requires SuperAdmin role
- **Authorization**: Bearer token in header
- **Response**: Array of user objects

## Debugging Tips:

1. Check backend console for logs (I added console.log statements)
2. Check frontend console for API errors
3. Verify you're logged in as superadmin (check badge in nav)
4. Try refreshing the page after creating a user
5. Check Network tab to see if API call is being made

## If you see "No users yet" message:

This means the API call either:
- Failed (check console for errors)
- Returned empty array (backend issue)
- Didn't execute (check if useEffect is running)

The frontend code has been updated with better error logging, so check the browser console!
