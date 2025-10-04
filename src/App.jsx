import './App.css'
import { Boton } from './components/Boton';
import { Item1 } from './components/Item1';
import { Item2 } from './components/Item2';
import { Item3 } from './components/Item3';
import { Item4 } from './components/Item4';
import { Item5 } from './components/Item5';
import { Item6 } from './components/Item6';

function App() {
//  const [count, setCount] = useState(0)
    const prod = {nombre:"Remera", precio: 10000, descripcion: "LALALALA"};

  return (
    <>
      <div>
        <Boton texto={"Enviar"} color={"green"}/>
        <Boton texto={"Cancelar"} color={"red"}/>
        <Item1
          nombre={prod.nombre} 
          precio={prod.precio}
          descripcion={prod.descripcion}
          >
          <button>Un Boton</button>
        </Item1>
        <Item2 item={prod}/>
        <Item3 {...prod}/>
        <Item4 {...prod} destacado = {true}/>
        <Item6 nombre="Remera" precio={5000} />
        <Item5>
          <p>Item 5</p>
          <hi>Este tiene children</hi>
          <p>{prod.nombre}</p>
          <p>{prod.precio}</p>
        </Item5>
      </div>
    </>
  );
}

export default App
