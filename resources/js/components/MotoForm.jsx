import { useEffect, useState } from 'react';

const CATEGORIAS = [
    'Deportivas',
    'Naked',
    'Adventure',
    'Sccoter',
    'Touring',
    'Custom',
    'Urbanas',
    'Off-road',
];

const EXPRESION_MARCA_PERMITIDA = /^[\p{L}\s]*$/u;
const EXPRESION_MARCA_VALIDA = /^[\p{L}\s]+$/u;

const ESTADO_INICIAL = {
    marca: '',
    categoria: '',
    nombre: '',
    cilindraje_cc: '',
};

export default function MotoForm({
    motoEnEdicion,
    alGuardar,
    alCancelarEdicion,
    enviando,
}) {
    const [formulario, setFormulario] = useState(ESTADO_INICIAL);
    const [errores, setErrores] = useState({});
    const [avisoMarca, setAvisoMarca] = useState('');

    const estaEditando = Boolean(motoEnEdicion);

    useEffect(() => {
        if (motoEnEdicion) {
            setFormulario({
                marca: motoEnEdicion.marca ?? '',
                categoria: motoEnEdicion.categoria ?? '',
                nombre: motoEnEdicion.nombre ?? '',
                cilindraje_cc:
                    motoEnEdicion.cilindraje_cc !== undefined &&
                    motoEnEdicion.cilindraje_cc !== null
                        ? String(motoEnEdicion.cilindraje_cc)
                        : '',
            });
            setErrores({});
            setAvisoMarca('');
        } else {
            setFormulario(ESTADO_INICIAL);
            setErrores({});
            setAvisoMarca('');
        }
    }, [motoEnEdicion]);

    const manejarCambioMarca = (evento) => {
        const valorIngresado = evento.target.value;

        if (!EXPRESION_MARCA_PERMITIDA.test(valorIngresado)) {
            setAvisoMarca('Solo se permiten letras y espacios en la marca.');
            setErrores((previo) => ({
                ...previo,
                marca: 'Solo se permiten letras y espacios (sin números ni símbolos).',
            }));
            return;
        }

        const limitado = valorIngresado.slice(0, 50);
        setAvisoMarca('');
        setFormulario((previo) => ({ ...previo, marca: limitado }));
        if (errores.marca) {
            setErrores((previo) => ({ ...previo, marca: '' }));
        }
    };

    const manejarTeclaMarca = (evento) => {
        if (
            evento.ctrlKey ||
            evento.metaKey ||
            evento.altKey ||
            [
                'Backspace',
                'Delete',
                'Tab',
                'Escape',
                'Enter',
                'ArrowLeft',
                'ArrowRight',
                'ArrowUp',
                'ArrowDown',
                'Home',
                'End',
            ].includes(evento.key)
        ) {
            return;
        }

        if (evento.key.length === 1 && !EXPRESION_MARCA_PERMITIDA.test(evento.key)) {
            evento.preventDefault();
            setAvisoMarca('Solo se permiten letras y espacios en la marca.');
            setErrores((previo) => ({
                ...previo,
                marca: 'Solo se permiten letras y espacios (sin números ni símbolos).',
            }));
        }
    };

    const manejarCambioNombre = (evento) => {
        const limitado = evento.target.value.slice(0, 100);
        setFormulario((previo) => ({ ...previo, nombre: limitado }));
        if (errores.nombre) {
            setErrores((previo) => ({ ...previo, nombre: '' }));
        }
    };

    const manejarCambioCategoria = (evento) => {
        setFormulario((previo) => ({ ...previo, categoria: evento.target.value }));
        if (errores.categoria) {
            setErrores((previo) => ({ ...previo, categoria: '' }));
        }
    };

    const manejarTeclaCilindraje = (evento) => {
        if (['.', ',', '-', '+', 'e', 'E'].includes(evento.key)) {
            evento.preventDefault();
        }
    };

    const manejarCambioCilindraje = (evento) => {
        const soloDigitos = evento.target.value.replace(/\D+/g, '').slice(0, 4);
        setFormulario((previo) => ({ ...previo, cilindraje_cc: soloDigitos }));
        if (errores.cilindraje_cc) {
            setErrores((previo) => ({ ...previo, cilindraje_cc: '' }));
        }
    };

    const validarFormulario = () => {
        const nuevosErrores = {};
        const marcaLimpia = formulario.marca.trim();
        const nombreLimpio = formulario.nombre.trim();
        const cilindrajeNumero = Number.parseInt(formulario.cilindraje_cc, 10);

        if (!marcaLimpia) {
            nuevosErrores.marca = 'La marca es obligatoria.';
        } else if (
            marcaLimpia.length > 50 ||
            !EXPRESION_MARCA_VALIDA.test(marcaLimpia)
        ) {
            nuevosErrores.marca =
                'La marca debe tener máximo 50 caracteres y solo letras y espacios.';
        }

        if (!formulario.categoria || !CATEGORIAS.includes(formulario.categoria)) {
            nuevosErrores.categoria = 'Selecciona una categoría válida.';
        }

        if (!nombreLimpio) {
            nuevosErrores.nombre = 'El nombre es obligatorio.';
        } else if (nombreLimpio.length > 100) {
            nuevosErrores.nombre =
                'El nombre debe tener máximo 100 caracteres.';
        }

        if (
            formulario.cilindraje_cc === '' ||
            Number.isNaN(cilindrajeNumero) ||
            String(cilindrajeNumero) !==
                formulario.cilindraje_cc.replace(/^0+(?=\d)/, '')
        ) {
            nuevosErrores.cilindraje_cc =
                'Ingresa un cilindraje entero entre 50 y 9999.';
        } else if (cilindrajeNumero <= 49 || cilindrajeNumero > 9999) {
            nuevosErrores.cilindraje_cc =
                'El cilindraje debe ser mayor a 49 y de máximo 4 dígitos (50 a 9999).';
        }

        setErrores(nuevosErrores);
        return Object.keys(nuevosErrores).length === 0;
    };

    const manejarEnvio = async (evento) => {
        evento.preventDefault();
        if (!validarFormulario()) {
            return;
        }

        const datosMoto = {
            marca: formulario.marca.trim(),
            categoria: formulario.categoria,
            nombre: formulario.nombre.trim(),
            cilindraje_cc: Number.parseInt(formulario.cilindraje_cc, 10),
        };

        const guardadoExitoso = await alGuardar(datosMoto, motoEnEdicion?.id ?? null);
        if (guardadoExitoso && !estaEditando) {
            setFormulario(ESTADO_INICIAL);
            setErrores({});
            setAvisoMarca('');
        }
    };

    const manejarCancelar = () => {
        setFormulario(ESTADO_INICIAL);
        setErrores({});
        setAvisoMarca('');
        alCancelarEdicion();
    };

    return (
        <section
            aria-label="Formulario de registro de motos"
            className="moto-card moto-form-contenedor p-4"
        >
            <form onSubmit={manejarEnvio} noValidate>
                <div className="row g-3">
                    <div className="col-12">
                        <label htmlFor="marca" className="form-label fw-semibold">
                            Marca
                        </label>
                        <input
                            id="marca"
                            name="marca"
                            type="text"
                            maxLength={50}
                            value={formulario.marca}
                            onChange={manejarCambioMarca}
                            onKeyDown={manejarTeclaMarca}
                            placeholder="Ej. Royal Enfield"
                            disabled={enviando}
                            className={`form-control ${errores.marca ? 'is-invalid' : ''}`}
                        />
                        {avisoMarca && !errores.marca && (
                            <div className="form-text text-danger">{avisoMarca}</div>
                        )}
                        {errores.marca && (
                            <div className="invalid-feedback d-block">{errores.marca}</div>
                        )}
                    </div>

                    <div className="col-12">
                        <label htmlFor="nombre" className="form-label fw-semibold">
                            Nombre
                        </label>
                        <input
                            id="nombre"
                            name="nombre"
                            type="text"
                            maxLength={100}
                            value={formulario.nombre}
                            onChange={manejarCambioNombre}
                            placeholder="Ej. MT-07"
                            disabled={enviando}
                            className={`form-control ${errores.nombre ? 'is-invalid' : ''}`}
                        />
                        {errores.nombre && (
                            <div className="invalid-feedback d-block">{errores.nombre}</div>
                        )}
                    </div>

                    <div className="col-12">
                        <label htmlFor="categoria" className="form-label fw-semibold">
                            Categoría
                        </label>
                        <select
                            id="categoria"
                            name="categoria"
                            value={formulario.categoria}
                            onChange={manejarCambioCategoria}
                            disabled={enviando}
                            className={`form-select ${errores.categoria ? 'is-invalid' : ''}`}
                        >
                            <option value="">Selecciona una categoría</option>
                            {CATEGORIAS.map((categoria) => (
                                <option key={categoria} value={categoria}>
                                    {categoria}
                                </option>
                            ))}
                        </select>
                        {errores.categoria && (
                            <div className="invalid-feedback d-block">
                                {errores.categoria}
                            </div>
                        )}
                    </div>

                    <div className="col-12">
                        <label htmlFor="cilindraje_cc" className="form-label fw-semibold">
                            Cilindraje CC
                        </label>
                        <input
                            id="cilindraje_cc"
                            name="cilindraje_cc"
                            type="number"
                            inputMode="numeric"
                            min={50}
                            max={9999}
                            step={1}
                            value={formulario.cilindraje_cc}
                            onChange={manejarCambioCilindraje}
                            onKeyDown={manejarTeclaCilindraje}
                            placeholder="Ej. 689"
                            disabled={enviando}
                            className={`form-control ${
                                errores.cilindraje_cc ? 'is-invalid' : ''
                            }`}
                        />
                        {errores.cilindraje_cc && (
                            <div className="invalid-feedback d-block">
                                {errores.cilindraje_cc}
                            </div>
                        )}
                    </div>
                </div>

                <div className="mt-4">
                    {!estaEditando ? (
                        <button
                            type="submit"
                            disabled={enviando}
                            className="btn-ingresar w-100"
                        >
                            Ingresar
                        </button>
                    ) : (
                        <div className="d-flex flex-column flex-md-row gap-2 w-100">
                            <button
                                type="submit"
                                disabled={enviando}
                                className="btn-accion-gris w-100"
                            >
                                Actualizar
                            </button>
                            <button
                                type="button"
                                disabled={enviando}
                                onClick={manejarCancelar}
                                className="btn-accion-gris w-100"
                            >
                                Cancelar
                            </button>
                        </div>
                    )}
                </div>
            </form>
        </section>
    );
}