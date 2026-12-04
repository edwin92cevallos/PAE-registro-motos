import { useState } from 'react';

export default function MotoTable({
    motos,
    alEditar,
    alEliminar,
    cargando,
    enviando,
}) {
    const [motoPorEliminar, setMotoPorEliminar] = useState(null);

    const solicitarEliminacion = (moto) => {
        setMotoPorEliminar(moto);
    };

    const cancelarEliminacion = () => {
        setMotoPorEliminar(null);
    };

    const confirmarEliminacion = async () => {
        if (!motoPorEliminar) {
            return;
        }
        const idObjetivo = motoPorEliminar.id;
        setMotoPorEliminar(null);
        await alEliminar(idObjetivo);
    };

    return (
        <section aria-label="Tabla de motos registradas" className="moto-card p-4">
            {motoPorEliminar && (
                <div
                    role="alert"
                    className="alert alert-warning border border-dark d-flex flex-column flex-md-row align-items-md-center justify-content-between gap-2 mb-3"
                >
                    <span className="fw-semibold">
                        ¿Confirmas que deseas eliminar el registro de{' '}
                        {motoPorEliminar.marca} {motoPorEliminar.nombre}?
                    </span>
                    <div className="d-flex flex-column flex-md-row gap-2">
                        <button
                            type="button"
                            disabled={enviando}
                            onClick={confirmarEliminacion}
                            className="btn btn-eliminar-rojo btn-sm px-3"
                        >
                            Eliminar
                        </button>
                        <button
                            type="button"
                            disabled={enviando}
                            onClick={cancelarEliminacion}
                            className="btn btn-accion-gris btn-sm px-3"
                        >
                            Cancelar
                        </button>
                    </div>
                </div>
            )}

            {cargando ? (
                <p className="m-0 text-center py-3">Cargando registros...</p>
            ) : !motos || motos.length === 0 ? (
                <p className="m-0 text-center py-3 fw-semibold">
                    Aún no hay datos registrados
                </p>
            ) : (
                <div className="table-responsive">
                    <table className="table table-hover align-middle mb-0">
                        <thead className="table-light">
                            <tr>
                                <th scope="col">Marca</th>
                                <th scope="col">Categoría</th>
                                <th scope="col">Nombre</th>
                                <th scope="col">Cilindraje CC</th>
                                <th scope="col">Editar</th>
                                <th scope="col">Eliminar</th>
                            </tr>
                        </thead>
                        <tbody>
                            {motos.map((moto, indice) => (
                                <tr key={moto.id ?? `fila-${indice + 1}`}>
                                    <td>{moto.marca}</td>
                                    <td>{moto.categoria}</td>
                                    <td>{moto.nombre}</td>
                                    <td>{moto.cilindraje_cc}</td>
                                    <td>
                                        <button
                                            type="button"
                                            disabled={enviando}
                                            onClick={() => alEditar(moto)}
                                            className="btn btn-editar-azul btn-sm px-3"
                                        >
                                            Editar
                                        </button>
                                    </td>
                                    <td>
                                        <button
                                            type="button"
                                            disabled={enviando}
                                            onClick={() => solicitarEliminacion(moto)}
                                            className="btn btn-eliminar-rojo btn-sm px-3"
                                        >
                                            Eliminar
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </section>
    );
}