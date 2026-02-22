# Form Validation Guide - WMS

## 📋 All Forms Now Include:

✅ **Required field indicators** (red asterisk *)
✅ **Placeholder examples** showing correct format
✅ **Character limits** displayed in placeholders
✅ **Helper text** below fields explaining requirements
✅ **HTML5 validation** (minLength, maxLength, pattern, min, max)
✅ **Clear error messages** from backend validation

---

## 🏢 Warehouse Creation

### Required Fields:
- **Name**: 2-100 characters
  - Example: "Main Warehouse", "Distribution Center A"
  
- **Location**: 2-200 characters
  - Example: "New York, NY 10001", "123 Main St, Los Angeles"
  
- **Capacity**: Minimum 1 unit
  - Example: 10000, 50000
  - Note: Maximum storage capacity in units

---

## 📦 Product Creation (Inventory)

### Required Fields:
- **SKU**: 2-50 characters
  - Example: "PROD-001", "ABC123", "laptop-dell-xps"
  - Note: Unique product identifier (any format accepted)
  
- **Product Name**: 2-200 characters
  - Example: "Laptop Dell XPS 15", "Office Chair Ergonomic"

### Optional Fields:
- **Description**: Max 1000 characters
  - Detailed product information

---

## 🏭 Supplier Creation

### Required Fields:
- **Supplier Name**: 2-100 characters
  - Example: "ABC Supplies Inc.", "Global Tech Distributors"

### Optional Fields:
- **Contact Person**: Max 100 characters
  - Example: "John Smith", "Jane Doe"
  
- **Email**: Valid email format
  - Example: "contact@supplier.com"
  - Validation: Must match email pattern
  
- **Phone**: Max 20 characters
  - Example: "+1-555-123-4567", "(555) 123-4567"
  
- **Address**: Max 500 characters
  - Example: "123 Business St, City, State, ZIP"

---

## 🛒 Order Creation

### Required Fields:
- **Customer Name**: 2-100 characters
  - Example: "John Doe", "ABC Company"
  
- **Order Items**: At least 1 item required
  - **Product**: Select from dropdown
  - **Quantity**: Minimum 1
    - Example: 5, 10, 100

### Optional Fields:
- **Customer Email**: Valid email format
  - Example: "customer@example.com"

---

## 📊 Stock Operations

### Stock In (Add Stock):

**Required Fields:**
- **Warehouse**: Select from dropdown
- **Quantity**: Minimum 1
  - Example: 100, 500
  - Note: Number of units to add

**Optional Fields:**
- **Bin Location**: Max 50 characters
  - Example: "A-12-3", "Shelf-B-05", "Zone-C-Row-4"
  - Note: Physical location in warehouse

### Stock Out (Remove Stock):

**Required Fields:**
- **Warehouse ID**: Enter warehouse number
- **Quantity**: Minimum 1
  - Must not exceed available stock

---

## 👥 User Creation

### Required Fields:
- **Username**: 3-50 characters
  - Format: Letters, numbers, and underscores only
  - Example: "john_doe", "admin_user", "warehouse_staff"
  - Pattern: `[a-zA-Z0-9_]+`
  
- **Password**: 6-100 characters
  - Example: "password123", "SecurePass2024"
  - Note: At least 6 characters required
  
- **Role**: Select from dropdown
  - **User**: Basic operations (stock in/out, view inventory)
  - **Admin**: Manage inventory & orders (create products, suppliers)
  - **Super Admin**: Full access (manage users, warehouses)

### Optional Fields:
- **Warehouse**: Select from dropdown or leave as "All Warehouses"
  - Assigns user to specific warehouse or grants access to all

---

## ✅ Validation Rules Summary

| Field Type | Min Length | Max Length | Pattern | Min Value |
|-----------|-----------|-----------|---------|-----------|
| Username | 3 | 50 | `[a-zA-Z0-9_]+` | - |
| Password | 6 | 100 | - | - |
| Name/Title | 2 | 100 | - | - |
| SKU | 2 | 50 | - | - |
| Email | - | - | Valid email | - |
| Phone | - | 20 | - | - |
| Description | - | 1000 | - | - |
| Address | - | 500 | - | - |
| Quantity | - | - | - | 1 |
| Capacity | - | - | - | 1 |
| Bin Location | - | 50 | - | - |

---

## 🚨 Common Validation Errors

### "field is required"
- You left a required field empty
- Look for fields marked with red asterisk (*)

### "field must be at least X characters"
- Your input is too short
- Check the minimum length in placeholder

### "field must be at most X characters"
- Your input is too long
- Check the maximum length in placeholder

### "field has invalid format"
- For username: Use only letters, numbers, and underscores
- For email: Use valid email format (user@domain.com)

### "field must be at least X"
- For numbers: Enter a value >= minimum
- Common for quantity and capacity fields

---

## 💡 Tips

1. **Read placeholder text** - It shows the correct format
2. **Check helper text** - Small gray text below fields explains requirements
3. **Look for red asterisks** - These mark required fields
4. **Use examples** - Placeholders show real examples you can follow
5. **Check error messages** - Backend returns specific validation errors

---

## 🎯 Quick Reference

**Creating a Warehouse?**
- Name: "Main Warehouse" (2-100 chars)
- Location: "New York, NY" (2-200 chars)
- Capacity: 10000 (min: 1)

**Creating a Product?**
- SKU: "PROD-001" (2-50 chars, any format)
- Name: "Laptop Dell XPS" (2-200 chars)
- Description: Optional (max 1000 chars)

**Creating a Supplier?**
- Name: "ABC Supplies" (2-100 chars, required)
- Everything else is optional

**Creating an Order?**
- Customer: "John Doe" (2-100 chars)
- Email: Optional but must be valid if provided
- Items: At least 1 product with quantity >= 1

**Creating a User?**
- Username: "john_doe" (3-50 chars, alphanumeric + underscore)
- Password: "password123" (min 6 chars)
- Role: Select appropriate role
- Warehouse: Optional
