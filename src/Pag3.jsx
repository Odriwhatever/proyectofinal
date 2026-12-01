import {useState} from 'react';
import './estilos.css'
function Pag3()
{
    const [contador, setContador] = useState(0);

    const sumar = () =>
    {
        setContador(contador + 1);
    }

    const restar = () =>
    {
        if (contador > 0)
        {
            setContador(contador - 1);
        }
    }

    return(
        <div>
            <h1>CONTADOR DE REGALOS DE PAPÁ NOEL</h1>

            <p>
                ¡Papá Noel está preparando sus regalos!
                Presiona el botón para descubrir cuántos regalos
                tiene preparados para los niños del mundo.
            </p>

            <h2>Regalos preparados: {contador}</h2>
            <img src="/Navidad familias.jfif" alt="" width="700" />

            <button onClick={sumar}class="btn-solid btn-styled theme-danger">
                Agregar un regalo
            </button>

            <br/>

            <button onClick={restar} class="btn-solid btn-styled theme-inverse" >
                Quitar un regalo
            </button>

            <br/>

            <p>
                {contador===0
                    ?"¡Papá Noel todavía no ha agregado regalos!"
                    :"¡Papá Noel tiene regalos preparados para Navidad!"}
            </p>

        </div>
    );
}

export default Pag3;
