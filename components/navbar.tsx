"use client";
import { Container, Nav, Navbar, Button } from 'react-bootstrap';

export default function AppNavbar() {
    return (
        <Navbar expand="lg" className="glass-nav py-3" fixed="top" variant="dark">
            <Container>
                <Navbar.Brand href="#" className="fw-bold fs-3" style={{ fontFamily: 'monospace' }}>
                    NEXUS<span className="text-gradient">.AI</span>
                </Navbar.Brand>
                <Navbar.Toggle aria-controls="navbarScroll" className="border-0" />
                <Navbar.Collapse id="navbarScroll">
                    <Nav className="ms-auto my-2 my-lg-0 fw-medium small text-uppercase ls-1">
                        <Nav.Link href="#home" className="mx-2 text-light hover-cyan">Core</Nav.Link>
                        <Nav.Link href="#services" className="mx-2 text-light hover-cyan">Solutions</Nav.Link>
                        <Nav.Link href="#work" className="mx-2 text-light hover-cyan">Prototypes</Nav.Link>
                        <Nav.Link href="#contact" className="mx-2 text-light hover-cyan">Access</Nav.Link>
                    </Nav>
                    <Button className="btn-neon ms-3 rounded-0 px-4 fw-bold">Initialize</Button>
                </Navbar.Collapse>
            </Container>
        </Navbar>
    );
}