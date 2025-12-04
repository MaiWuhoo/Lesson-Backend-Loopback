const {DataSource} = require('loopback-datasource-juggler');

const ds = new DataSource({
  name: 'mysqlconnection',
  connector: 'mysql',
  host: 'localhost',
  port: 3306,
  user: 'root',
  password: '',
  database: 'classicmodels',
});

console.log('Attempting to connect...');

ds.connect(function (err) {
  if (err) {
    console.error('❌ Connection failed!');
    console.error('Error:', err.message);
    process.exit(1);
  }

  console.log('✅ Connected successfully!');

  // Test 1: Raw SQL query to check tables
  console.log('\n--- Test 1: Raw SQL Query ---');
  ds.connector.execute('SHOW TABLES', [], function (err, tables) {
    if (err) {
      console.error('Error:', err);
    } else {
      console.log('Tables from SHOW TABLES:', tables);
    }
  });

  // Test 2: Query information_schema
  console.log('\n--- Test 2: Information Schema Query ---');
  const sql =
    "SELECT TABLE_NAME FROM information_schema.TABLES WHERE TABLE_SCHEMA = 'classicmodels'";
  ds.connector.execute(sql, [], function (err, tables) {
    if (err) {
      console.error('Error:', err);
    } else {
      console.log('Tables from information_schema:', tables);
    }
  });

  // Test 3: Discover with different options
  console.log('\n--- Test 3: Discover Models ---');
  ds.discoverModelDefinitions(
    {
      schema: 'classicmodels',
      views: false,
    },
    function (err, models) {
      if (err) {
        console.error('Discovery error:', err.message);
      } else {
        console.log('Discovered models:', models);
        console.log('Total:', models.length);
      }

      // Test 4: Try discover schemas
      console.log('\n--- Test 4: Discover Schemas ---');
      ds.discoverSchemas(
        'customers',
        {schema: 'classicmodels'},
        function (err, schemas) {
          if (err) {
            console.error('Schema discovery error:', err.message);
          } else {
            console.log('Customer schema:', JSON.stringify(schemas, null, 2));
          }
          ds.disconnect();
          process.exit();
        },
      );
    },
  );
});
