import './estilos.css'
function Cartilla(props)
{
    return(
        <div className="car">
            <div >
                <h2>{props.titulo}</h2>
            </div>
            <div>
                <img src={props.foto} width={props.w}/>
            </div>
            <div>
                <p>{props.desc}</p>
            </div>
        </div>

    );
}
export default Cartilla;