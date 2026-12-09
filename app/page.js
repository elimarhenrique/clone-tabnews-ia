import ConfettiEffect from "./confetti";

export const revalidate = 60;

async function getTotalContents() {
  try {
    const res = await fetch(
      "https://www.tabnews.com.br/api/v1/contents?strategy=new&per_page=1",
      {
        next: { revalidate: 60 },
      },
    );

    const totalRowsHeader = res.headers.get("x-pagination-total-rows");
    if (totalRowsHeader) {
      const parsed = parseInt(totalRowsHeader, 10);
      if (!isNaN(parsed)) return parsed;
    }
  } catch (error) {
    console.error("Erro ao buscar conteúdos do TabNews:", error);
  }
  return null;
}

export default async function HomePage() {
  const totalContents = await getTotalContents();

  return (
    <>
      <ConfettiEffect />
      <main
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
          maxWidth: "720px",
          padding: "2.5rem 1.5rem",
          margin: "0 auto",
        }}
      >
        <div
          style={{
            display: "inline-block",
            padding: "0.4rem 1rem",
            marginBottom: "1.5rem",
            fontSize: "0.875rem",
            fontWeight: 600,
            textTransform: "uppercase",
            letterSpacing: "0.08em",
            borderRadius: "9999px",
            backgroundColor: "rgba(56, 189, 248, 0.15)",
            color: "#38bdf8",
            border: "1px solid rgba(56, 189, 248, 0.3)",
          }}
        >
          🚧 Em Construção
        </div>

        <h1
          style={{
            fontSize: "clamp(1.5rem, 4vw, 2.25rem)",
            fontWeight: 700,
            lineHeight: 1.4,
            color: "#f0f6fc",
            margin: "0 0 1.5rem 0",
          }}
        >
          Estamos neste exato momento reconstruindo o TabNews, um lugar na
          internet para quem trabalha com tecnologia e precisa consumir
          conteúdos com &quot;valor concreto&quot;.
        </h1>

        <div
          style={{
            margin: "1rem 0 2rem 0",
            padding: "1.25rem 2rem",
            backgroundColor: "#161b22",
            borderRadius: "12px",
            border: "1px solid #30363d",
            boxShadow: "0 8px 24px rgba(0, 0, 0, 0.3)",
            width: "100%",
            maxWidth: "420px",
          }}
        >
          <span
            style={{
              display: "block",
              fontSize: "0.9rem",
              color: "#8b949e",
              marginBottom: "0.35rem",
            }}
          >
            Total de conteúdos publicados no TabNews
          </span>
          <span
            style={{
              fontSize: "2.25rem",
              fontWeight: 800,
              color: "#2ea043",
              letterSpacing: "-0.02em",
            }}
          >
            {totalContents !== null
              ? new Intl.NumberFormat("pt-BR").format(totalContents)
              : "Indisponível"}
          </span>
        </div>

        <a
          href="https://www.tabnews.com.br"
          target="_blank"
          rel="noopener noreferrer"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "0.5rem",
            padding: "0.75rem 1.5rem",
            backgroundColor: "#238636",
            color: "#ffffff",
            textDecoration: "none",
            fontSize: "1rem",
            fontWeight: 600,
            borderRadius: "8px",
            transition: "background-color 0.2s ease",
          }}
        >
          Acessar o TabNews Oficial →
        </a>
      </main>
    </>
  );
}
