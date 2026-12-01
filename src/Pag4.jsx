function Pag4() {
    return (
        <div>
            <h1>UNA SORPRESA NAVIDEÑA</h1>

            <div className="contenido1">

                <p>
                    ¡Sorpresa especial!
                    Presiona el botón y descubre el mensaje navideño
                </p>

                <button type="button"className="btn btn-danger" data-bs-toggle="modal"data-bs-target="#exampleModal">
                    Presiona
                </button>

                {/* Modal */}
                <div className="modal fade" id="exampleModal" tabIndex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true">
                    <div className="modal-dialog">
                        <div className="modal-content">

                        <img src="/cebra.jpg" alt="" width="270" />

                            <div className="modal-body">
                                <h2>¡La Cebra te manda un abrazo!</h2>

                                <p>
                                    La Cebra de La Paz te da un gran abrazo
                                    y te desea una Feliz Navidad llena de
                                    alegría, amor, paz y momentos especiales
                                    junto a las personas que quieres.
                                </p>

                                <p>
                                    ¡Que la magia de la Navidad ilumine
                                    tu hogar y que nunca falten las sonrisas!
                                </p>

                                <h3> ¡Feliz Navidad!</h3>
                            </div>


                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
}

export default Pag4;