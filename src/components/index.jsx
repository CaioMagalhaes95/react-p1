import './index.css';
import { Link } from 'react-router-dom';

export default function Header(){
    return (
        <header>

            <nav name="lista">
                <Link to='/'>Home</Link>
                <Link to='/about'>About</Link>
                <Link to='/contact'>Contact</Link>
            </nav>
        </header>
    )
}