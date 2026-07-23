import {BrowserRouter,Route, Routes} from "react-router";

import UserLayout from "./nav/userLayout";
import { About, Contact, Home, Error, Face } from "./nav/nav";
export default function AppRoutes(){
    return(
        <BrowserRouter>
        <Routes>
            <Route>
            <Route index element={<UserLayout/>}/>
            <Route path="/" element={<Home/>}/>
            <Route path="*" element={<Error/>}/>
            <Route path="/home" element={<Home/>}/>
            <Route path="/Contact" element={<Contact/>}/>
            <Route path="/about" element={<About/>}/>
            </Route>
            <Route path="/" element={<Face/>}/>
            <Route index element={<Face/>}/>
        </Routes>
        </BrowserRouter>
    )
}