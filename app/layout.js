export const metadata = {
  title: 'Lista de Nomes',
  description: 'Lista de nomes centralizada',
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body
        style={{
          margin: 0,
          minHeight: '100vh',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          fontFamily: 'Arial, sans-serif',
          backgroundColor: '#f7f9fa',
        }}
      >
        {children}
      </body>
    </html>
  );
}
