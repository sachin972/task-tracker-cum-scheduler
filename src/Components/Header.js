import React from "react";
import { Link } from "react-router-dom";

export default function Header(){
    return (
        <header>
            <nav className="mx-4">
                <ul className="flex list-none">
                    <li className="p-1.5">
                        <Link to="/project"> Projects </Link>
                    </li>
                    <li className="p-1.5">
                        <Link to="/documentation"> Documentation </Link>
                    </li>
                </ul>
            </nav>
        </header>
    );
}