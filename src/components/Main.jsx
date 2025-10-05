import React from "react";
import { Container, Row, Col, Button } from "react-bootstrap";

const Main = () => {
    return (
        <main className="py-5 bg-light">
            <Container className="p-3 mx-auto">
                <Row className="align-items-center justify-content-center">
                    <Col md={6} className="mx-auto text-center">
                        <h2>Hola mundo desde React </h2>
                        <p>
                            Lorem ipsum dolor sit amet consectetur, adipisicing elit.
                            Eos quaerat illo rem perspiciatis, consectetur temporibus iste
                            obcaecati atque asperiores accusantium totam autem tenetur
                            veniam, nulla excepturi repellendus quidem adipisci provident.
                        </p>
                        <Button variant="primary">Ingresar</Button>
                    </Col>
                    <Col md={6} className="mx-auto text-center">
                        <img
                            src="https://picsum.photos/600/400"
                            className="img-fluid rounded shadow"
                        />
                    </Col>
                </Row>
            </Container>
        </main>
    );
};

export default Main;