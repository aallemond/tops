import React from "react";
import Link from "react-router-dom";
import { Navbar, Nav, Container, NavLink, NavbarBrand, NavbarToggle, NavbarCollapse , Image} from "react-bootstrap";


const Header = () => {
    return(
        <Navbar expand='sm' bg="light" data-bs-theme='light'>
            <NavbarToggle aria-controls="responsive-navbar-nav"/>
            <NavbarCollapse id='responsive-navbar-nav'>
                <Container>
                    <Image></Image>
                </Container>
            </NavbarCollapse>

        </Navbar>
    )
}

export default Header;
