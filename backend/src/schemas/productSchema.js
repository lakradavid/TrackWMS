export const createProductSchema = {
  sku: {
    type: 'string',
    required: true,
    minLength: 2,
    maxLength: 50
  },
  name: {
    type: 'string',
    required: true,
    minLength: 2,
    maxLength: 200
  },
  description: {
    type: 'string',
    required: false,
    maxLength: 1000
  },
  price: {
    type: 'number',
    required: true,
    min: 0
  },
  currency: {
    type: 'string',
    required: true,
    enum: ['USD', 'INR']
  },
  category_id: {
    type: 'number',
    required: false
  }
};

export const stockInSchema = {
  product_id: {
    type: 'number',
    required: true
  },
  warehouse_id: {
    type: 'number',
    required: true
  },
  quantity: {
    type: 'number',
    required: true,
    min: 1
  },
  bin_location: {
    type: 'string',
    required: false,
    maxLength: 50
  }
};

export const stockOutSchema = {
  product_id: {
    type: 'number',
    required: true
  },
  warehouse_id: {
    type: 'number',
    required: true
  },
  quantity: {
    type: 'number',
    required: true,
    min: 1
  }
};
