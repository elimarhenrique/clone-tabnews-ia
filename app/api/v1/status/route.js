import database from "../../../../infra/database.js";

export const dynamic = "force-dynamic";

/**
 * Returns the current timestamp and live PostgreSQL status metrics.
 * @returns {Promise<Response>}
 */
export async function GET() {
  let client;
  try {
    const updatedAt = new Date().toISOString();
    client = await database.getNewClient();

    const databaseVersionResult = await client.query("SHOW server_version;");
    const databaseVersionValue = databaseVersionResult.rows[0].server_version;

    const databaseMaxConnectionsResult = await client.query(
      "SHOW max_connections;",
    );
    const databaseMaxConnectionsValue = parseInt(
      databaseMaxConnectionsResult.rows[0].max_connections,
      10,
    );

    const databaseName = process.env.POSTGRES_DB;
    const databaseOpenedConnectionsResult = await client.query({
      text: "SELECT count(*)::int FROM pg_stat_activity WHERE datname = COALESCE($1, current_database());",
      values: [databaseName ?? null],
    });
    const databaseOpenedConnectionsValue =
      databaseOpenedConnectionsResult.rows[0].count;

    return Response.json(
      {
        updated_at: updatedAt,
        dependencies: {
          database: {
            version: databaseVersionValue,
            max_connections: databaseMaxConnectionsValue,
            opened_connections: databaseOpenedConnectionsValue,
          },
        },
      },
      { status: 200 },
    );
  } catch (error) {
    console.error("Erro ao consultar status do banco de dados:", error);
    return Response.json(
      {
        error: "Erro interno ao verificar o status do serviço.",
      },
      { status: 500 },
    );
  } finally {
    await client?.end();
  }
}
