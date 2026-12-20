const cell = (value) => {
  let text = String(value ?? "");
  // A spreadsheet would run text that starts like this as a formula.
  if (typeof value === "string" && /^[=+\-@\t\r]/.test(text)) text = `'${text}`;
  return /[",\n\r]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text;
};

/* Saves rows as a CSV file. columns: [{ label, value: (row) => ... }] */
export const downloadCsv = (name, columns, rows) => {
  const lines = [
    columns.map(({ label }) => cell(label)),
    ...rows.map((row) => columns.map(({ value }) => cell(value(row)))),
  ];
  const blob = new Blob(["\uFEFF", lines.map((l) => l.join()).join("\r\n")], {
    type: "text/csv;charset=utf-8",
  });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = `${name}.csv`;
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 1000);
};
