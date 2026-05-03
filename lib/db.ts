import { Pool } from 'pg';

const pool = new Pool({
  database: 'callvoicebot',
  // Defaults will use the OS user and standard local postgres configuration
});

export default pool;
