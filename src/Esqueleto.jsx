import Menu from './Menu.jsx';
import Principal from './Principal.jsx';

function Footer() {
    return (
        <div>
            <h2>Diseñado por: Adriana Gomez Heredia</h2>
            <p>Feliz Navidad adelantada a quien lea esto ;-)</p>
        </div>
    );
}

function Redes() {
    return (
        <div>
            <div>
                <img src="/facebook.avif" alt="Facebook" width="300" />
            </div>
            <br />
            <hr />
            <br />
            <div>
                <img src="/twitter.jpg" alt="Twitter" width="270" />
            </div>
            <br />
            <hr />
            <br />
            <div>
                <img src="/instagram.png" alt="Instagram" width="340" />
            </div>
        </div>
    );
}

function Esqueleto() {
    return (
        <div className="Padre">
            <div className="c1">
                <h1>NAVIDAD EN LA PAZ</h1>
            </div>

            <div className="c2">
                <Menu />
            </div>

            <div className="c3">
                <Principal />
            </div>

            <div className="c4">
                <Redes />
            </div>

            <div className="c5">
                <Footer />
            </div>
        </div>
    );
}

export default Esqueleto;