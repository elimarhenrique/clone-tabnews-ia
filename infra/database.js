import { Client } from "pg";

function getSSLValues() {
  if (process.env.POSTGRES_CA) {
    return {
      ca: process.env.POSTGRES_CA,
    };
  }

  if (process.env.POSTGRES_SSL === "true") {
    return true;
  }

  if (process.env.POSTGRES_SSL === "false") {
    return false;
  }

  return Boolean(process.env.DATABASE_URL);
}

/**
 * Creates and connects a new PostgreSQL client, preferring DATABASE_URL over separate credentials.
 * @returns {Promise<Client>} Connected pg Client instance.
 */
async function getNewClient() {
  const clientConfig = process.env.DATABASE_URL
    ? {
        connectionString: process.env.DATABASE_URL,
        ssl: getSSLValues(),
      }
    : {
        host: process.env.POSTGRES_HOST,
        port: Number(process.env.POSTGRES_PORT || 5432),
        user: process.env.POSTGRES_USER,
        database: process.env.POSTGRES_DB,
        password: process.env.POSTGRES_PASSWORD,
        ssl: getSSLValues(),
      };

  const client = new Client(clientConfig);

  await client.connect();
  return client;
}

/**
 * Executes a SQL query against PostgreSQL and closes the client connection.
 * @param {string | import("pg").QueryConfig} queryObject
 * @returns {Promise<import("pg").QueryResult>}
 */
async function query(queryObject) {
  let client;
  try {
    client = await getNewClient();
    return await client.query(queryObject);
  } catch (error) {
    console.error(error);
    throw error;
  } finally {
    await client?.end();
  }
}

const database = {
  query,
  getNewClient,
};

export default database;
