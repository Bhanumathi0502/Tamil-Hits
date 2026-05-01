import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import 'bootstrap/dist/css/bootstrap.min.css';
import Card from 'react-bootstrap/Card';

import boomi from './leo.jpg';
import dear from './jai-bhim.webp';
import imaika from './kantara.jpeg';
import jai from './leo.jpg';
import leo from './sirai.jpg';
import vaathi from './sirai.jpg';
import valimai from './vaathi.jpg';

import './act7.2.css';

function App() {
  return (
    <>
      <h1 className="head">TAMIL HITS</h1>

      <ul>
        <li><a href="#about">About</a></li>
        <li><a href="#product">Products</a></li>
        <li><a href="#checkout">CheckOut</a></li>
      </ul>

      {/* ABOUT */}
      <div id="about"></div>
      <h2 className="sidehead1">About</h2>
      <p className="abt-para">
        We want to entertain the world. Whatever your taste, and no matter where
        you live, we give you access to best-in-class films.
      </p>
      <br /><br />

      <h2 className="sidehead1">Featured Film</h2>
      <p className="abt-para">Every week there is a featured film and this week "Leo"</p>
      <img className="leo" src={leo} alt="Leo Movie" />
      <br /><br /><br />

      {/* PRODUCTS */}
      <div id="product"></div>
      <h1 className="sidehead1">Products</h1>
      <br />

      <Container>
        <Row>
          <Col>
            <Card style={{ width: '18rem' }}>
              <Card.Img variant="top" src={boomi} />
              <Card.Body>
                <Card.Title>Boomi</Card.Title>
              </Card.Body>
            </Card>
          </Col>

          <Col>
            <Card style={{ width: '18rem' }}>
              <Card.Img variant="top" src={dear} />
              <Card.Body>
                <Card.Title>Dear Comrade</Card.Title>
              </Card.Body>
            </Card>
          </Col>

          <Col>
            <Card style={{ width: '18rem' }}>
              <Card.Img variant="top" src={imaika} />
              <Card.Body>
                <Card.Title>Imaika Nodigal</Card.Title>
              </Card.Body>
            </Card>
          </Col>
        </Row>

        <br />

        <Row>
          <Col>
            <Card style={{ width: '18rem' }}>
              <Card.Img variant="top" src={jai} />
              <Card.Body>
                <Card.Title>Jai Bhim</Card.Title>
              </Card.Body>
            </Card>
          </Col>

          <Col>
            <Card style={{ width: '18rem' }}>
              <Card.Img variant="top" src={vaathi} />
              <Card.Body>
                <Card.Title>Vaathi</Card.Title>
              </Card.Body>
            </Card>
          </Col>

          <Col>
            <Card style={{ width: '18rem' }}>
              <Card.Img variant="top" src={valimai} />
              <Card.Body>
                <Card.Title>Valimai</Card.Title>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>

      <br /><br />

      {/* CHECKOUT */}
      <div id="checkout"></div>
      <h2 className="sidehead1">CheckOut</h2>
      <br />

      <h3 className="sidehead2">Your Cart</h3>
      <p className="sidehead2">Cash Balance</p>
      <br />

      <h2 className="sidehead2">Billing Address</h2>
      <br />

      <form>
        <input type="text" placeholder="First Name" /> &nbsp;&nbsp;&nbsp;
        <input type="text" placeholder="Last Name" />
        <br /><br />

        <input type="text" placeholder="Username" /> &nbsp;&nbsp;&nbsp;
        <input type="email" placeholder="Email (optional)" />
        <br /><br />

        <input type="text" placeholder="Address" /> &nbsp;&nbsp;&nbsp;
        <input type="text" placeholder="Address 2 (optional)" />
        <br /><br />

        <input type="text" placeholder="Country" /> &nbsp;&nbsp;&nbsp;
        <input type="text" placeholder="State" />
        <br /><br />

        <button type="submit">Continue to Checkout</button>
      </form>

      <br />

      {/* PAYMENT */}
      <form>
        <label>
          <input type="radio" name="payment" /> Credit Card
        </label>
        <br />

        <label>
          <input type="radio" name="payment" /> Debit Card
        </label>
        <br />

        <label>
          <input type="radio" name="payment" /> PayPal
        </label>
        <br /><br />

        <input type="text" placeholder="Name on Card" />
        <br /><br />

        <input type="text" placeholder="Card Number" />
      </form>
    </>
  );
}

export default App;
