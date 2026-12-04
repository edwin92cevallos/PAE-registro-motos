import { StrictMode, useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import axios from 'axios';
import 'bootstrap/dist/css/bootstrap.min.css';
import Header from './components/Header.jsx';
import MotoForm from './components/MotoForm.jsx';
import MotoTable from './components/MotoTable.jsx';
import Footer from './components/Footer.jsx';

axios.defaults.headers.common['X-Requested-With'] = 'XMLHttpRequest';

const tokenCsrf = document
    .querySelector('meta[name="csrf-token"]')
    ?.getAttribute('content');

if (tokenCsrf) {
    axios.defaults.headers.common['X-CSRF-TOKEN'] = tokenCsrf;
}

const MENSAJE_ERROR_GENERICO = 'Ocurrió un error verificar la incidencia';

function RegistroMotosApp() {
    const [motos, setMotos] = useState([]);
    const [motoEnEdicion, setMotoEnEdicion] = useState(null);
    const [cargando, setCargando] = useState(true);
    const [enviando, setEnviando] = useState(false);
    const [aviso, setAviso] = useState(null);

    const obtenerMotos = async (mostrarCargando = true) => {
        if (mostrarCargando) {
            setCargando(true);
        }
        try {
            const respuesta = await axios.get('/motos');
            const lista = Array.isArray(respuesta.data?.data)
                ? respuesta.data.data
                : [];
            setMotos(lista);
        } catch {
            setAviso({
                tipo: 'danger',
                texto: MENSAJE_ERROR_GENERICO,
            });
        } finally {
            if (mostrarCargando) {
                setCargando(false);
            }
        }
    };

    useEffect(() => {
        obtenerMotos(true);
    }, []);

    const manejarGuardarMoto = async (datosMoto, idEdicion) => {
        setEnviando(true);
        setAviso(null);
        try {
            if (idEdicion) {
                await axios.put(`/motos/${idEdicion}`, datosMoto);
                setMotoEnEdicion(null);
                setAviso({
                    tipo: 'success',
                    texto: 'Registro actualizado correctamente.',
                });
            } else {
                await axios.post('/motos', datosMoto);
                setAviso({
                    tipo: 'success',
                    texto: 'Registro ingresado correctamente.',
                });
            }
            await obtenerMotos(false);
            return true;
        } catch {
            setAviso({
                tipo: 'danger',
                texto: MENSAJE_ERROR_GENERICO,
            });
            return false;
        } finally {
            setEnviando(false);
        }
    };

    const manejarIniciarEdicion = (moto) => {
        setAviso(null);
        setMotoEnEdicion(moto);
    };

    const manejarCancelarEdicion = () => {
        setAviso(null);
        setMotoEnEdicion(null);
    };

    const manejarEliminarMoto = async (idMoto) => {
        setEnviando(true);
        setAviso(null);
        try {
            await axios.delete(`/motos/${idMoto}`);
            if (motoEnEdicion?.id === idMoto) {
                setMotoEnEdicion(null);
            }
            setAviso({
                tipo: 'success',
                texto: 'Registro eliminado correctamente.',
            });
            await obtenerMotos(false);
        } catch {
            setAviso({
                tipo: 'danger',
                texto: MENSAJE_ERROR_GENERICO,
            });
        } finally {
            setEnviando(false);
        }
    };

    const cerrarAviso = () => {
        setAviso(null);
    };

    return (
        <div className="d-flex flex-column min-vh-100">
            <Header />

            <main className="flex-grow-1 py-4">
                <div className="container">
                    {aviso && (
                        <div
                            role="alert"
                            className={`alert alert-${aviso.tipo} alert-dismissible fade show border border-dark mb-4`}
                        >
                            <span>{aviso.texto}</span>
                            <button
                                type="button"
                                className="btn-close"
                                aria-label="Cerrar"
                                onClick={cerrarAviso}
                            />
                        </div>
                    )}

                    <div className="mb-4">
                        <MotoForm
                            motoEnEdicion={motoEnEdicion}
                            alGuardar={manejarGuardarMoto}
                            alCancelarEdicion={manejarCancelarEdicion}
                            enviando={enviando}
                        />
                    </div>

                    <div>
                        <MotoTable
                            motos={motos}
                            alEditar={manejarIniciarEdicion}
                            alEliminar={manejarEliminarMoto}
                            cargando={cargando}
                            enviando={enviando}
                        />
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
}

function montarAplicacion() {
    const contenedorRaiz = document.getElementById('root');

    if (!contenedorRaiz) {
        return;
    }

    if (!window.__motoReactRoot) {
        window.__motoReactRoot = createRoot(contenedorRaiz);
    }

    window.__motoReactRoot.render(
        <StrictMode>
            <RegistroMotosApp />
        </StrictMode>,
    );
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', montarAplicacion);
} else {
    montarAplicacion();
}

export default RegistroMotosApp;