export const createSupplierSchema = {
  name: {
    type: 'string',
    required: true,
    minLength: 2,
    maxLength: 100
  },
  contact_person: {
    type: 'string',
    required: false,
    maxLength: 100
  },
  email: {
    type: 'string',
    required: false,
    pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  },
  phone: {
    type: 'string',
    required: false,
    maxLength: 20
  },
  address: {
    type: 'string',
    required: false,
    maxLength: 500
  }
};
