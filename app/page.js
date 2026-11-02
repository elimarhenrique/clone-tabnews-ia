export default function HomePage() {
  const names = ['ELIMAR', 'MARIA', 'HELIO', 'MARLON'];

  return (
    <ul
      style={{
        listStyle: 'none',
        padding: 0,
        margin: 0,
        textAlign: 'center',
        fontSize: '2.5rem',
        fontWeight: 'bold',
        textTransform: 'uppercase',
        lineHeight: 1.8,
        color: '#222',
      }}
    >
      {names.map((name) => (
        <li key={name}>{name}</li>
      ))}
    </ul>
  );
}
