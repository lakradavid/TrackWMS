export const createOrderSchema = {
  customer_name: {
    type: 'string',
    required: true,
    minLength: 2,
    maxLength: 100
  },
  customer_email: {
    type: 'string',
    required: false,
    pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  },
  customer_address: {
    type: 'string',
    required: false,
    maxLength: 500
  },
  customer_phone: {
    type: 'string',
    required: false,
    maxLength: 20
  },
  items: {
    type: 'array',
    required: true,
    minLength: 1
  }
};

export const updateOrderStatusSchema = {
  status: {
    type: 'string',
    required: true,
    enum: ['pending', 'picking', 'packing', 'shipped', 'delivered', 'cancelled']
  }
};
