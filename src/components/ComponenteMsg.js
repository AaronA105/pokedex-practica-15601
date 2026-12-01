
import React from 'react';

const ComponenteMsg = () => {

  const messages = Array.from({ length: 10 }, (_, i) => (
    <p key={i}>Hola soy un componente en React</p>
  ));

  return <div>{messages}</div>;
};

export default ComponenteMsg;