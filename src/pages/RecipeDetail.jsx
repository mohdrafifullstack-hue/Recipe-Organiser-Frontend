import { useEffect, useState } from "react";
import { Container, Row, Col, Image } from "react-bootstrap";
import { useParams } from "react-router";
import axios from "axios";
const RecipeDetail = () => {
  const { id } = useParams();
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  useEffect(() => {
    const fetchDetail = async () => {
      try {
        setLoading(true);
        const response = await axios.get("https://recipe-organiser-backend.onrender.com/recipe");
        console.log(response.data);
        
        setData(response.data);
        setError("");
      } catch (error) {
        setError(error.message);
        setLoading(false);
      } finally {
        setLoading(false);
      }
    };
    fetchDetail();
  }, [id]);

  if (loading) {
    return <p>Laoding...</p>;
  }

  if (error) {
    return <p>{error}</p>;
  }

  const detail = data.find(item => item._id === id);

  console.log(detail);
  

  return (
    <Container className="my-5">
      <h3 className="mb-3">{detail?.name}</h3>
      <Row className="align-items-start">
        <Col md={4} sm={12} className="mb-3">
          <Image
            src={detail?.imageUrl}
            alt={detail?.name}
            fluid
            rounded
            className="shadow-sm"
          />
        </Col>

        {/* Right Side (5/6 width) */}
        <Col md={8} sm={12}>
          <h5 className="mb-3">Cuisine: {detail?.cuisineType}</h5>

          <div className="mb-3">
            <h5>Ingredients:</h5>
            <p>
              {detail?.ingredients}
            </p>
          </div>

          <div>
            <h5>Instructions:</h5>
            <ol>
              {
                detail?.instructions.map(list => (<li>{list}</li>))
              }
            </ol>
          </div>
        </Col>
      </Row>
    </Container>
  );
};
export default RecipeDetail;
