"use client";
import { Container, Row, Col, Form, Button } from 'react-bootstrap';

function ContactSection() {
    return (
        <section id="contact" style={{ background: '#050505', padding: '80px 0' }}>
            <Container>
                <div className="card-cyber rounded-4 overflow-hidden" style={{ border: '1px solid rgba(255,255,255,0.1)' }}>
                    <Row className="g-0">
                        {/* Kolom Kiri - Info & Dark Digital Map */}
                        <Col md={5} className="p-5 d-flex flex-column justify-content-center position-relative text-white">

                            {/* Background Image dengan Filter Cyberpunk */}
                            <div style={{
                                position: 'absolute',
                                top: 0, left: 0, right: 0, bottom: 0,
                                backgroundImage: 'url(/images/maps.jpg)',
                                backgroundSize: 'cover',
                                filter: 'invert(1) hue-rotate(180deg) contrast(1.5) brightness(0.6)',
                            }}></div>
                            {/* Overlay warna biru transparan */}
                            <div style={{ position: 'absolute', inset: 0, background: 'rgba(5, 10, 30, 0.85)', zIndex: 1 }}></div>

                            {/* Konten */}
                            <div style={{ position: 'relative', zIndex: 2 }}>
                                <h6 className="text-gradient fw-bold text-uppercase ls-2 mb-3">Status: Online</h6>
                                <h2 className="display-6 fw-bold mb-4 font-monospace">Establish<br />Connection</h2>
                                <p className="mb-5 text-white-50">Ready to deploy AI solutions? Transmit your data requirements to our central server.</p>

                                <div className="mt-auto border-start border-2 border-info ps-4">
                                    <p className="mb-1 text-info fw-bold small text-uppercase">Secure Channel</p>
                                    <p className="mb-4 fw-bold font-monospace">hello@nexus.ai</p>

                                    <p className="mb-1 text-info fw-bold small text-uppercase">Direct Line</p>
                                    <p className="fw-bold font-monospace">+62 812 0000 1010</p>
                                </div>
                            </div>
                        </Col>

                        {/* Kolom Kanan - Form Gelap */}
                        <Col md={7} className="p-5" style={{ background: '#0f1219' }}>
                            <h3 className="fw-bold mb-4 text-white font-monospace">Input Message Data</h3>
                            <Form>
                                <Row>
                                    <Col md={6} className="mb-4">
                                        <Form.Control
                                            type="text"
                                            placeholder="Agent Name"
                                            className="bg-transparent text-white border-secondary rounded-0 py-2"
                                            style={{ border: 'none', borderBottom: '1px solid #333' }}
                                        />
                                    </Col>
                                    <Col md={6} className="mb-4">
                                        <Form.Control
                                            type="email"
                                            placeholder="Secure Email"
                                            className="bg-transparent text-white border-secondary rounded-0 py-2"
                                            style={{ border: 'none', borderBottom: '1px solid #333' }}
                                        />
                                    </Col>
                                </Row>
                                <Form.Group className="mb-5">
                                    <Form.Control
                                        as="textarea"
                                        rows={4}
                                        placeholder="Enter command or inquiry..."
                                        className="bg-transparent text-white border-secondary rounded-0 py-2"
                                        style={{ border: 'none', borderBottom: '1px solid #333' }}
                                    />
                                </Form.Group>
                                <Button className="btn-neon w-100 py-3 fw-bold rounded-0">
                                    Transmit Data
                                </Button>
                            </Form>
                        </Col>
                    </Row>
                </div>
            </Container>
        </section>
    );
}

export default ContactSection;