// Currency utility functions
export const CURRENCIES = {
  USD: { symbol: '$', name: 'US Dollar', code: 'USD' },
  INR: { symbol: '₹', name: 'Indian Rupee', code: 'INR' }
};

export const formatCurrency = (amount, currency = 'USD') => {
  const currencyInfo = CURRENCIES[currency] || CURRENCIES.USD;
  const numAmount = parseFloat(amount) || 0;
  
  if (currency === 'INR') {
    // Indian number formatting with commas
    return `${currencyInfo.symbol}${numAmount.toLocaleString('en-IN', { 
      minimumFractionDigits: 2, 
      maximumFractionDigits: 2 
    })}`;
  } else {
    // US number formatting
    return `${currencyInfo.symbol}${numAmount.toLocaleString('en-US', { 
      minimumFractionDigits: 2, 
      maximumFractionDigits: 2 
    })}`;
  }
};

export const getCurrencySymbol = (currency = 'USD') => {
  return CURRENCIES[currency]?.symbol || '$';
};

export const getCurrencyName = (currency = 'USD') => {
  return CURRENCIES[currency]?.name || 'US Dollar';
};

// Exchange rate (simplified - in real app, fetch from API)
export const EXCHANGE_RATES = {
  USD_TO_INR: 83.12,
  INR_TO_USD: 0.012
};

export const convertCurrency = (amount, fromCurrency, toCurrency) => {
  if (fromCurrency === toCurrency) return amount;
  
  const numAmount = parseFloat(amount) || 0;
  
  if (fromCurrency === 'USD' && toCurrency === 'INR') {
    return numAmount * EXCHANGE_RATES.USD_TO_INR;
  } else if (fromCurrency === 'INR' && toCurrency === 'USD') {
    return numAmount * EXCHANGE_RATES.INR_TO_USD;
  }
  
  return numAmount;
};