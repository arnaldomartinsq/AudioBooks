import { useState } from 'react';

function SeletorCapitulos(props) {
    const [aberto, setAberto] = useState(false);

    return (
        <div className="seletor-container">

            <button 
                className="seletor"
                onClick={() => setAberto(!aberto)}
            >
                <i className="bi bi-list-task"></i>
                <p>{`Capítulo ${props.capituloAtual}`}</p>
                <i className={`bi ${aberto ? 'bi-chevron-up' : 'bi-chevron-down'}`}></i>
            </button>

            {aberto && (
                <div className="lista-capitulos">
                    <button
                        onClick={() => {
                            props.setFaixaAtual(0);
                            setAberto(false);
                        }}
                    >
                        Intro
                    </button>

                    {Array.from(
                        { length: props.totalCapitulos },
                        (_, i) => i + 1
                    ).map(capitulo => (
                        <button
                            key={capitulo}
                            onClick={() => {
                                props.setFaixaAtual(capitulo);
                                setAberto(false);
                            }}
                        >
                            Capítulo {capitulo}
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
}

export default SeletorCapitulos;