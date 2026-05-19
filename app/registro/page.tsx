'use client';

import "../formStyle.css";
import { useRegistro } from "../hooks/useRegistro";

export default function Registro() {

    const {

        nome, setNome,
        username, setUsername,
        password, setPassword,
        cadastrar

    } = useRegistro();

    return (

        <div className="cadastro-container">

            <form className="cadastro-card" onSubmit={cadastrar}>

                <h1>Cadastro</h1>

                <div className="input-group">

                    <input
                        className="input-field"
                        type="text"
                        placeholder="Digite seu nome"
                        value={nome}
                        onChange={(e) => setNome(e.target.value)}
                        required
                    />

                </div>

                <div className="input-group">

                    <input
                        className="input-field"
                        type="text"
                        placeholder="Digite seu username"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        required
                    />

                </div>

                <div className="input-group">

                    <input
                        className="input-field"
                        type="password"
                        placeholder="Digite sua senha"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />

                </div>

                <button className="btn-cadastro" type="submit">

                    Concluir Cadastro

                </button>

            </form>

        </div>
    );
}