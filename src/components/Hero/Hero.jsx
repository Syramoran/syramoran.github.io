import Nav from '../Nav/Nav.jsx';
import Malla from '../Malla/Malla.jsx';
import './Hero.css';

export default function Hero() {
  return (
    <section className="hero">
      <Malla />
      <Nav />
      <h1 className="marca">SM</h1>
    </section>
  );
}
