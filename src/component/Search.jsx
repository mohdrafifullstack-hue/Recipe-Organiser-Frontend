import { Container, Row, Col, Form} from "react-bootstrap";
const Search = ({searchTerm, setSearchTerm, onSearch}) => {

  return (
    <Container className="my-5">
      <Row className="justify-content-start">
        <Col md={6}>
          {" "}
          {/* Half width on medium and larger screens */}
          <Form>
            <Form.Group controlId="exampleInput">
              <Form.Control
                type="text"
                placeholder="Search by recipe name"
                className="py-2"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)} onKeyDown={(e) => {
                  if(e.key === 'Enter'){
                    e.preventDefault();
                    onSearch();
                  }
                }}
              />
            </Form.Group>
          </Form>
        </Col>
      </Row>
    </Container>
  );
};

export default Search;
