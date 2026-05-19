'use client';

import './navbar.css';
import { useRouter } from 'next/navigation';
import Cookies from 'js-cookie';
import { useEffect, useState } from 'react';

export default function Navbar() {

    const userouter = useRouter();

    // Função logout
    function sair() {

        Cookies.remove('logged');
        Cookies.remove('userName');

        userouter.push('/');

    }
     const router = useRouter();
    const [nome, setNome] = useState("");


    useEffect(() => {
        const userName = Cookies.get("userName");
       
        if (userName) {
            setNome(userName);
        } else {
            // Caso o cookie suma por algum motivo, volta para o login
            router.push("/");
        }
    }, [router]);


    function logout() {
        Cookies.remove("logged");
        Cookies.remove("userName");
        router.push("/");
    }

    return (

        <nav className="navbar">
            <h2>Seja Bem vindo! {nome}</h2>
            <div className="navbar-logo">
                <a href='/dashboard'>Dashboard</a>
                <a href='/produtos'>Produtos</a>
            </div>
            <button className="logout-btn" onClick={sair}>
                Sair
            </button>

        </nav>
    );
}