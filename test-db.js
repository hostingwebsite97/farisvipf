import { createClient } from '@libsql/client';
const client = createClient({ url: 'file:local.db' });
async function run() {
  const res = await client.execute("SELECT * FROM settings WHERE key='page_code_home'");
  console.log(res.rows);
}
run();
