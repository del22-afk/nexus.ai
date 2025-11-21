"use client";
import { Container, Row, Col } from "react-bootstrap";
import 'bootstrap-icons/font/bootstrap-icons.css';

export default function Footer() {
    return (
        <footer style={{ background: '#020202', borderTop: '1px solid #111' }} className="text-white py-5 mt-auto font-monospace">
            <Container>
                <Row className="gy-4">
                    <Col md={4}>
                        <h4 className="fw-bold mb-3">NEXUS<span className="text-gradient">.AI</span></h4>
                        <p className="text-white-50 small">
                            Initializing the next generation of artificial intelligence. Secured. Decentralized. Autonomous.
                        </p>
                        <div className="d-flex gap-3 mt-4">
                            <a href="#" className="text-white opacity-50 hover-opacity-100"><i className="bi bi-github fs-5"></i></a>
                            <a href="#" className="text-white opacity-50 hover-opacity-100"><i className="bi bi-twitter-x fs-5"></i></a>
                            <a href="#" className="text-white opacity-50 hover-opacity-100"><i className="bi bi-linkedin fs-5"></i></a>
                            <a href="#" className="text-white opacity-50 hover-opacity-100"><i className="bi bi-discord fs-5"></i></a>
                        </div>
                    </Col>
                    <Col md={2} xs={6}>
                        <h6 className="fw-bold mb-3 text-info text-uppercase small ls-1">System</h6>
                        <ul className="list-unstyled text-white-50 small">
                            <li className="mb-2"><a href="#" className="text-decoration-none text-white-50 hover-text-white">Protocol</a></li>
                            <li className="mb-2"><a href="#" className="text-decoration-none text-white-50 hover-text-white">Database</a></li>
                            <li className="mb-2"><a href="#" className="text-decoration-none text-white-50 hover-text-white">Security</a></li>
                        </ul>
                    </Col>
                    <Col md={2} xs={6}>
                        <h6 className="fw-bold mb-3 text-info text-uppercase small ls-1">Legal</h6>
                        <ul className="list-unstyled text-white-50 small">
                            <li className="mb-2"><a href="#" className="text-decoration-none text-white-50 hover-text-white">Terms</a></li>
                            <li className="mb-2"><a href="#" className="text-decoration-none text-white-50 hover-text-white">Privacy</a></li>
                            <li className="mb-2"><a href="#" className="text-decoration-none text-white-50 hover-text-white">License</a></li>
                        </ul>
                    </Col>
                    <Col md={4}>
                        <h6 className="fw-bold mb-3 text-info text-uppercase small ls-1">Updates</h6>
                        <p className="text-white-50 small">Join our neural network.</p>
                        <div className="d-flex gap-0">
                            <input
                                type="email"
                                className="form-control form-control-sm border-secondary bg-transparent text-white rounded-0"
                                placeholder="Enter email..."
                                style={{ borderColor: '#333' }}
                            />
                            <button className="btn btn-sm btn-outline-info rounded-0 px-3">JOIN</button>
                        </div>
                    </Col>
                </Row>
                <hr className="border-secondary opacity-25 my-4" />
                <div className="text-center text-white-50 small" style={{ fontSize: '0.75rem' }}>
                    SYSTEM STATUS: STABLE &bull; &copy; {new Date().getFullYear()} NEXUS AI CORP.
                </div>
            </Container>
        </footer>
    );
}