export const metadata = {
  title: "Em Construção - TabNews",
  description: "Estamos reconstruindo o TabNews",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body
        style={{
          margin: 0,
          minHeight: "100vh",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          fontFamily:
            '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif',
          backgroundColor: "#0d1117",
          color: "#c9d1d9",
        }}
      >
        {children}
      </body>
    </html>
  );
}
