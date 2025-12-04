const {DataSource} = require('loopback-datasource-juggler');
const fs = require('fs');
const path = require('path');

const ds = new DataSource({
  name: 'mysqlconnection',
  connector: 'mysql',
  host: 'localhost',
  port: 3306,
  user: 'root',
  password: '',
  database: 'classicmodels',
});

const modelsDir = path.join(__dirname, 'src', 'models');

// Ensure models directory exists
if (!fs.existsSync(modelsDir)) {
  fs.mkdirSync(modelsDir, {recursive: true});
}

ds.connect(function (err) {
  if (err) {
    console.error('Connection failed:', err);
    process.exit(1);
  }

  console.log('✅ Connected successfully!');

  // ADD schema: 'classicmodels' here
  ds.discoverModelDefinitions(
    {schema: 'classicmodels'},
    function (err, models) {
      if (err) {
        console.error('Discovery error:', err);
        process.exit(1);
      }

      console.log(`\n📊 Found ${models.length} tables\n`);
      let processedCount = 0;

      models.forEach(function (model) {
        const tableName = model.name;

        ds.discoverSchemas(
          tableName,
          {schema: 'classicmodels'},
          function (err, schemas) {
            if (err) {
              console.error(`Error discovering ${tableName}:`, err);
              return;
            }

            const schemaKey = `classicmodels.${tableName}`;
            const schema = schemas[schemaKey];

            if (!schema) {
              console.error(`No schema found for ${tableName}`);
              return;
            }

            // Generate model class name (capitalize first letter)
            const className =
              tableName.charAt(0).toUpperCase() + tableName.slice(1);

            // Build model file content
            let modelContent = `import {Entity, model, property} from '@loopback/repository';\n\n`;
            modelContent += `@model({\n`;
            modelContent += `  settings: {\n`;
            modelContent += `    mysql: {schema: 'classicmodels', table: '${tableName}'}\n`;
            modelContent += `  }\n`;
            modelContent += `})\n`;
            modelContent += `export class ${className} extends Entity {\n`;

            // Add properties
            for (const propName in schema.properties) {
              const prop = schema.properties[propName];

              modelContent += `  @property({\n`;
              modelContent += `    type: '${prop.type.toLowerCase()}',\n`;

              if (prop.id) {
                modelContent += `    id: true,\n`;
                modelContent += `    generated: ${prop.generated},\n`;
              }

              if (prop.required) {
                modelContent += `    required: true,\n`;
              }

              if (prop.length) {
                modelContent += `    length: ${prop.length},\n`;
              }

              if (prop.precision !== null && prop.precision !== undefined) {
                modelContent += `    precision: ${prop.precision},\n`;
              }

              if (prop.scale !== null && prop.scale !== undefined) {
                modelContent += `    scale: ${prop.scale},\n`;
              }

              modelContent += `    mysql: {\n`;
              modelContent += `      columnName: '${prop.mysql.columnName}',\n`;
              modelContent += `      dataType: '${prop.mysql.dataType}',\n`;
              modelContent += `      nullable: '${prop.mysql.nullable}'\n`;
              modelContent += `    }\n`;
              modelContent += `  })\n`;
              modelContent += `  ${propName}${prop.required ? '' : '?'}: ${prop.type.toLowerCase()};\n\n`;
            }

            modelContent += `  constructor(data?: Partial<${className}>) {\n`;
            modelContent += `    super(data);\n`;
            modelContent += `  }\n`;
            modelContent += `}\n\n`;
            modelContent += `export interface ${className}Relations {\n`;
            modelContent += `  // describe navigational properties here\n`;
            modelContent += `}\n\n`;
            modelContent += `export type ${className}WithRelations = ${className} & ${className}Relations;\n`;

            // Write to file
            const fileName = `${tableName}.model.ts`;
            const filePath = path.join(modelsDir, fileName);

            fs.writeFileSync(filePath, modelContent);
            console.log(`✅ Generated: ${fileName}`);

            processedCount++;

            if (processedCount === models.length) {
              console.log(
                `\n🎉 All ${models.length} models generated successfully!`,
              );

              // Generate index.ts
              generateIndexFile(models);

              ds.disconnect();
              process.exit(0);
            }
          },
        );
      });
    },
  );
});

function generateIndexFile(models) {
  let indexContent = '';

  models.forEach(model => {
    const tableName = model.name;
    indexContent += `export * from './${tableName}.model';\n`;
  });

  const indexPath = path.join(__dirname, 'src', 'models', 'index.ts');
  fs.writeFileSync(indexPath, indexContent);
  console.log(`✅ Generated: index.ts`);
}
