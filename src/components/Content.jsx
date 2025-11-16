export default function Content() {
    return (
        <section style={{ padding: "20px", flexGrow: 1 }}>
            <h2>Contenido principal</h2>

            <div className="row g-4">

                <div className="col-md-4">
                    <div className="card">
                        <img src="/img/cura valera ies np.jpg" className="card-img-top" />            <div className="card-body">
                            <h5 className="card-title">Información 1</h5>
                            <p className="card-text">Texto de ejemplo 1</p>
                        </div>
                    </div>
                </div>

                <div className="col-md-4">
                    <div className="card">
                        <img src="/img/5fae839d-28e7-42d8-9a33-4bc020576862.jpg" className="card-img-top" />
                        <div className="card-body">
                            <h5 className="card-title">Información 2</h5>
                            <p className="card-text">texto de ejemplo 2</p>
                        </div>
                    </div>
                </div>

                <div className="col-md-4">
                    <div className="card">
                        <img src="/img/hq720.jpg" className="card-img-top" />
                        <div className="card-body">
                            <h5 className="card-title">Información 3</h5>
                            <p className="card-text">texto de ejemplo 3</p>
                        </div>
                    </div>
                </div>

            </div>

            <h3 style={{ marginTop: "30px" }}>Galería de Andalucía</h3>

            <div className="row g-3">
                <img src="/img/shutterstock_733845475.jpg" className="col-4" />
                <img src="/img/sevilla-guias-espana.jpg" className="col-4" />
                <img src="/img/image_107753.jpeg" className="col-4" />
            </div>

        </section>
    );
}