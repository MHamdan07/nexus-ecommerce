export function formatPKR(amount) {
  if (amount === undefined || amount === null || isNaN(amount)) return 'Rs. 0';
  const num = Number(amount);
  return 'Rs. ' + num.toLocaleString('en-PK', {
    maximumFractionDigits: 0,
    minimumFractionDigits: 0
  });
}

export function formatDate(dateString) {
  if (!dateString) return 'N/A';
  const date = new Date(dateString);
  if (isNaN(date.getTime())) return dateString;
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  }).format(date);
}

export function formatDateTime(dateString) {
  if (!dateString) return 'N/A';
  const date = new Date(dateString);
  if (isNaN(date.getTime())) return dateString;
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  }).format(date);
}

export function formatPercent(val) {
  return `${(Number(val) * 100).toFixed(0)}%`;
}
