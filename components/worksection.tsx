"use client";
import { Container, Row, Col, Card, Badge, Button } from 'react-bootstrap';

function WorkSection() {
    const works = [
        { title: "Project: CYBER_DASH", category: "Analytics", img: "/images/card.jpg" },
        { title: "Project: NEON_CITY", category: "Smart Grid", img: "/images/card1.jpg" },
        { title: "Project: BIO_LINK", category: "MedTech AI", img: "/images/card2.jpg" },
    ];

    return (
        <section id="work" style={{ background: '#0b0f19' }}>
            <Container>
                <Row className="align-items-end mb-5">
                    <Col md={8}>
                        <h6 className="text-gradient fw-bold text-uppercase">Database</h6>
                        <h2 className="display-5 fw-bold text-white">Deployed Units</h2>
                    </Col>
                    <Col md={4} className="text-md-end">
                        <Button variant="outline-light" className="rounded-0 text-uppercase small ls-1">View All Data</Button>
                    </Col>
                </Row>
                <Row>
                    {works.map((item, index) => (
                        <Col key={index} md={4} className="mb-4">
                            <Card className="card-cyber border-0 h-100">
                                {/* Filter grayscale + contrast biar gambar jadi dark moody */}
                                <Card.Img variant="top" src={item.img} style={{ height: '250px', objectFit: 'cover', filter: 'grayscale(60%) contrast(120%)' }} />
                                <Card.Body className="p-4">
                                    <Badge bg="transparent" className="border border-secondary text-secondary mb-2 rounded-0">{item.category}</Badge>
                                    <Card.Title className="fw-bold text-white font-monospace">{item.title}</Card.Title>
                                    <Card.Text className="text-muted small">
                                        Classified data processed successfully. Metrics operational.
                                    </Card.Text>
                                    <a href="#" className="text-gradient text-decoration-none fw-bold small stretched-link text-uppercase">Access Logs &rarr;</a>
                                </Card.Body>
                            </Card>
                        </Col>
                    ))}
                </Row>
            </Container>
        </section>
    );
}

export default WorkSection;