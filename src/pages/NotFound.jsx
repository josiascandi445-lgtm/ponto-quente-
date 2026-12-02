import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <section className="section notfound">
      <div className="container narrow center-text">
        <h1>Esta página saiu do menu</h1>
        <p>O endereço que abriste não existe. Volta ao início e escolhe outra coisa.</p>
        <Link to="/" className="btn btn-primary">Voltar ao início</Link>
      </div>
    </section>
  );
}
