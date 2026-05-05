import { FileBlob, SpreadsheetFile } from "@oai/artifact-tool";

const file = await FileBlob.load("C:/Users/wcc03/Documents/New project/outputs/24-html-effects-index.xlsx");
const workbook = await SpreadsheetFile.importXlsx(file);
const table = await workbook.inspect({
  kind: "table",
  range: "HTML Effects!A1:F25",
  include: "values",
  tableMaxRows: 25,
  tableMaxCols: 6,
});
console.log(table.ndjson);
const errors = await workbook.inspect({
  kind: "match",
  searchTerm: "#REF!|#DIV/0!|#VALUE!|#NAME\\?|#N/A",
  options: { useRegex: true, maxResults: 50 },
  summary: "formula error scan",
});
console.log(errors.ndjson);
await workbook.render({ sheetName: "HTML Effects", range: "A1:F25", scale: 1 });
console.log("render-ok");
