import { Telefono } from './Marcos.jsx';
import boda from '../../assets/festeja/tpl-boda-moderna.webp';
import quince from '../../assets/festeja/tpl-quince-princesa.webp';
import cumple from '../../assets/festeja/tpl-cumple-festivo.webp';

// Tres invitaciones superpuestas: la portada del caso y la tarjeta en /trabajos.
export default function TresTelefonos({ className = '' }) {
  return (
    <div className={`tres-tel ${className}`}>
      <Telefono src={quince} alt="Invitación de quinceañera hecha con Festejá" className="tres-tel__izq" />
      <Telefono src={cumple} alt="Invitación de cumpleaños hecha con Festejá" className="tres-tel__der" />
      <Telefono src={boda} alt="Invitación de boda hecha con Festejá" className="tres-tel__centro" />
    </div>
  );
}
