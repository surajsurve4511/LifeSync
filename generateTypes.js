import fs from 'fs';

const sql = fs.readFileSync('supabase_rls_setup.sql', 'utf-8');

const tableRegex = /CREATE TABLE IF NOT EXISTS public\.([a-z_]+)\s*\(([\s\S]*?)\);/g;

let typesFile = `// Auto-generated types from Supabase SQL\n\n`;

let match;
while ((match = tableRegex.exec(sql)) !== null) {
  const tableName = match[1];
  const columnsBlock = match[2];

  // Convert snake_case to PascalCase for interface name
  const interfaceName = tableName.split('_').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join('');

  typesFile += `export interface ${interfaceName} {\n`;

  const columnLines = columnsBlock.split('\n');
  for (const line of columnLines) {
    const colMatch = line.trim().match(/^([a-z_]+)\s+([A-Z\s]+)(.*)/i);
    if (colMatch) {
      const colName = colMatch[1];
      const colTypeSQL = colMatch[2].trim().toUpperCase();
      let tsType = 'any';

      if (colTypeSQL.includes('UUID') || colTypeSQL.includes('TEXT') || colTypeSQL.includes('VARCHAR')) {
        tsType = 'string';
      } else if (colTypeSQL.includes('INT') || colTypeSQL.includes('DECIMAL') || colTypeSQL.includes('NUMERIC')) {
        tsType = 'number';
      } else if (colTypeSQL.includes('BOOLEAN')) {
        tsType = 'boolean';
      } else if (colTypeSQL.includes('TIMESTAMP') || colTypeSQL.includes('DATE')) {
        tsType = 'string'; // Usually comes back as ISO string
      } else if (colTypeSQL.includes('JSONB') || colTypeSQL.includes('JSON')) {
        tsType = 'any'; // Could be typed better, but any is safe for json
      }

      const isOptional = !line.includes('NOT NULL') || line.includes('DEFAULT');
      typesFile += `  ${colName}${isOptional ? '?' : ''}: ${tsType};\n`;
    }
  }

  typesFile += `}\n\n`;
}

fs.writeFileSync('app/src/types.ts', typesFile);
console.log('Types generated to app/src/types.ts');
