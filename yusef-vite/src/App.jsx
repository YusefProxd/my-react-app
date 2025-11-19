import React, { useState } from 'react';
import Button from './components/Button';
import Navbar from './components/Navbar';
import Card from './components/Card';
import Modal from './components/Modal';
import Form from './components/Form';
import List from './components/List';
import Accordion from './components/Accordion';
import Spinner from './components/Spinner';
import Alert from './components/Alert';
import Footer from './components/Footer';

function App() {
  const [showModal, setShowModal] = useState(false);

  return (
    <div>
      <Navbar links={[{ text: 'Inicio', href: '/' }, { text: 'Acerca', href: '/about' }]} />
      <div style={{ padding: '20px' }}>
        <Button text="Abrir Modal" onClick={() => setShowModal(true)} />
        <Card title="Ejemplo" content="Contenido de la tarjeta" />
        <List items={['Uno', 'Dos', 'Tres']} />
        <Accordion title="Más info" content="Detalles aquí" />
        <Form onSubmit={(data) => alert(`Nombre: ${data.name}, Email: ${data.email}`)} />
        <Alert message="Esto es una alerta" type="warning" />
        <Spinner />
      </div>
      <Modal isOpen={showModal} onClose={() => setShowModal(false)}>
        <p>¡Hola desde el modal!</p>
      </Modal>
      <Footer text="© 2025 Mi App" />
    </div>
  );
}

export default App;