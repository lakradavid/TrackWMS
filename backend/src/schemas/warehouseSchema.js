export const createWarehouseSchema = {
  name: {
    type: 'string',
    required: true,
    minLength: 2,
    maxLength: 100
  },
  location: {
    type: 'string',
    required: true,
    minLength: 2,
    maxLength: 200
  },
  capacity: {
    type: 'number',
    required: true,
    min: 1
  }
};
