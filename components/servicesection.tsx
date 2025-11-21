"use client";
import { Container, Row, Col, Card, Image } from 'react-bootstrap';

function ServiceSection() {
    const services = [
        { title: "Neural Networks", desc: "Deep learning algorithms designed to predict market trends.", icon: "/images/about-icon1.png" },
        { title: "Quantum Encryption", desc: "Unbreakable security protocols for your data assets.", icon: "/images/about-icon2.png" },
        { title: "Automation Core", desc: "Self-managing bots that optimize your workflow 24/7.", icon: "/images/about-icon3.png" },
    ];

    return (
        <section id="services" style={{ background: '#050505' }}>
            <Container>
                <div className="text-center mb-5">
                    <h6 className="text-gradient fw-bold text-uppercase ls-2">Capabilities</h6>
                    <h2 className="display-5 fw-bold text-white">System Modules</h2>
                </div>
                <Row>
                    {services.map((svc, index) => (
                        <Col key={index} md={4} className="mb-4">
                            <Card className="card-cyber h-100 text-center p-4">
                                <Card.Body>
                                    <div className="mb-4 d-inline-block p-3 rounded-circle" style={{ background: 'rgba(0, 243, 255, 0.1)' }}>
                                        {/* Filter invert biar ikon hitam jadi putih/terang */}
                                        <Image src={svc.icon} alt={svc.title} width={50} height={50} style={{ filter: 'invert(1) drop-shadow(0 0 5px cyan)' }} />
                                    </div>
                                    <Card.Title className="fw-bold mb-3 font-monospace">{svc.title}</Card.Title>
                                    <Card.Text className="text-muted small">{svc.desc}</Card.Text>
                                </Card.Body>
                            </Card>
                        </Col>
                    ))}
                </Row>
            </Container>
        </section>
    );
}

export default ServiceSection;