'use client';

import { useState } from "react";
import { useRouter } from "next/navigation";
import api from "../lib/api";

export function useRegistro() {

    const router = useRouter();

    const [nome, setNome] = useState("");
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");

    function cadastrar(evento: React.FormEvent) {

        evento.preventDefault();

        const novoUsuario = {

            nome: nome,
            username: username,
            password: password

        };

        api.post("/users", novoUsuario)

            .then(() => {

                alert("Cadastro realizado com sucesso!");

                router.push("/");

            })

            .catch(() => {

                alert("Erro ao cadastrar usuário!");

            });
    }

    return {

        nome, setNome,
        username, setUsername,
        password, setPassword,
        cadastrar

    };
}