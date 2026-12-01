
function Pag1() {
    return (
        <div>
            <h1>TRADICIONES NAVIDEÑAS</h1>
                {/* carrusel*/}
                <div id="carouselExampleInterval" class="carousel slide" data-bs-autoplay="true">
                    <div className="carousel-inner rounded-5">
                        <div className="carousel-item active" data-bs-interval="2000">
                        <img src="/chocolatada.jfif" className="d-block w-100" alt="Chocolatada navideña"/>
                        </div>
                        <div className="carousel-item" data-bs-interval="4000">
                        <img src="/pesebre.jfif" className="d-block w-100" alt="Pesebre navideño"/>
                        </div>
                        <div className="carousel-item" data-bs-interval="6000">
                        <img src="/desfile navidad.jpg" className="d-block w-100" alt="Desfile navideño" />
                        </div>
                    </div>
                    <div class="d-flex justify-content-between align-items-center mt-3">
                        <h2>Presione el boton de reproducir para iniciar el carrusel</h2>
                        <div class="carousel-indicators">
                        <button type="button" data-bs-target="#carouselExampleInterval" data-bs-slide-to="0" class="active" aria-current="true" aria-label="Slide 1"></button>
                        <button type="button" data-bs-target="#carouselExampleInterval" data-bs-slide-to="1" aria-label="Slide 2"></button>
                        <button type="button" data-bs-target="#carouselExampleInterval" data-bs-slide-to="2" aria-label="Slide 3"></button>
                        </div>
                        <button class="btn-icon btn-sm carousel-control-play-pause" type="button" data-bs-target="#carouselExampleInterval" aria-label="Pause" data-bs-pause-label="Pause" data-bs-play-label="Play">
                        <span class="carousel-icon-pause" aria-hidden="true"></span>
                        <span class="carousel-icon-play" aria-hidden="true"></span>
                        </button>
                    </div>
                </div>
                {/* carrusel*/}

        </div>
    );
}

export default Pag1;


