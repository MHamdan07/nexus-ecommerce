export function exportToCSV(filename, headers, rows) {
  if (!rows || !rows.length) {
    alert('No data available to export.');
    return;
  }

  const csvHeader = headers.map(h => `"${h.label}"`).join(',');
  const csvBody = rows.map(row => {
    return headers.map(h => {
      let val = row[h.key];
      if (val === undefined || val === null) val = '';
      if (typeof val === 'object') val = JSON.stringify(val);
      // Escape double quotes
      const escaped = String(val).replace(/"/g, '""');
      return `"${escaped}"`;
    }).join(',');
  }).join('\n');

  const csvContent = 'data:text/csv;charset=utf-8,\uFEFF' + encodeURIComponent(`${csvHeader}\n${csvBody}`);
  const link = document.createElement('a');
  link.setAttribute('href', csvContent);
  link.setAttribute('download', `${filename}_${new Date().toISOString().slice(0, 10)}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
