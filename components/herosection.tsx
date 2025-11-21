"use client";
import Carousel from 'react-bootstrap/Carousel';
import { Button, Container, Row, Col } from 'react-bootstrap';

const HeroSection = () => {
    const slides = [
        {
            title: "AI-Driven Future",
            subtitle: "Accelerating humanity through neural networks and quantum computing.",
            imageUrl: "/images/bg.jpg",
        },
        {
            title: "Cyber Security Elite",
            subtitle: "Protecting your digital infrastructure with autonomous defense systems.",
            imageUrl: "/images/bg1.jpg",
        },
        {
            title: "Digital Evolution",
            subtitle: "Transforming legacy systems into intelligent organic networks.",
            imageUrl: "/images/bg2.jpg",
        },
    ];

    return (
        <section id="home" className="p-0">
            <Carousel fade indicators={false} controls={false} interval={2000}>
                {slides.map((slide, index) => (
                    <Carousel.Item key={index}>
                        <div
                            style={{
                                backgroundImage: `url(${slide.imageUrl})`,
                                backgroundSize: "cover",
                                backgroundPosition: "center",
                                height: "100vh",
                                position: "relative"
                            }}
                        >
                            {/* Overlay gelap biru pekat agar terlihat techy */}
                            <div style={{
                                position: 'absolute', inset: 0,
                                background: 'linear-gradient(to bottom, rgba(5,5,10,0.8), rgba(0,0,0,0.95))',
                                mixBlendMode: 'multiply'
                            }}></div>

                            <Container className="h-100 d-flex align-items-center justify-content-center text-center position-relative" style={{ zIndex: 2 }}>
                                <Row>
                                    <Col md={10} className="mx-auto text-white">
                                        <h6 className="text-gradient text-uppercase mb-3" style={{ letterSpacing: '3px' }}>System Online v2.0</h6>
                                        <h1 className="display-2 fw-bold mb-4" style={{ fontFamily: 'monospace' }}>{slide.title}</h1>
                                        <p className="lead mb-5 text-white-50">{slide.subtitle}</p>
                                        <div className="d-flex justify-content-center gap-3">
                                            <Button className="btn-neon px-5 py-3 rounded-0">Explore System</Button>
                                        </div>
                                    </Col>
                                </Row>
                            </Container>
                        </div>
                    </Carousel.Item>
                ))}
            </Carousel>
        </section>
    );
};

export default HeroSection;