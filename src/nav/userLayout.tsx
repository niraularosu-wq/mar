import "./style.css"
import { Link, Outlet } from "react-router"

export default function UserLayout(){
    
    return(
        <div>
            <nav>
                <center>
                <ul>
                    <li>
                        <Link to="/Home">Home</Link>
                        </li>
                    <li><Link to="/contact">Contact</Link></li>
                    <li><Link to="/about">About</Link></li>
                </ul>
                </center>
                
            </nav>
            
        <Outlet/>

        </div>
        
    )
}
