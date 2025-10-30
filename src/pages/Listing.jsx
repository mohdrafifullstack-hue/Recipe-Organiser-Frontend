import { Container, Row, Col, Card, Button, Alert } from "react-bootstrap";
import Search from "../component/Search";
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
const RecipeList = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState("");
  const [searchTerm, setSearchTerm] = useState("");

  const fetchData = async () => {
    try {
      setLoading(true);
      const response = await axios.get("https://recipe-organiser-backend.onrender.com/recipe");
      setData(response.data);
      setError("")
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    fetchData();
  }, []);

  const handleRecipeSearch = async () => {
    if (!searchTerm.trim()) {
      fetchData();
      return;
    }
    try {
      setLoading(true);
      const response = await axios.get(
        `https://recipe-organiser-backend.onrender.com/recipe/search?name=${searchTerm}`
      );

      setData(response.data.recipe || []);
      setError("");
    } catch (error) {
      setError("Server Error while search recipe by name");
      setData([]);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <p>Loading....</p>;
  }

  if (error) {
    return <p>Error: {error.message}</p>;
  }

  const handleDelete = async (id) => {
    try {
      await axios.delete(`https://recipe-organiser-backend.onrender.com/recipe/${id}`);
      setSuccess("Recipe delete successfully");
    } catch (error) {
      setError("Failed to delete: ", error.message);
    }
  };

  return (
    <Container className="my-5">
      <Search
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        onSearch={handleRecipeSearch}
      />
      <h2 className="mb-4 fw-bold">All Recipes</h2>
      {success && <Alert>{success}</Alert>}
      <Row>
        {data.map((recipe) => (
          <Col md={3} sm={6} xs={12} key={recipe._id} className="mb-4">
            <Card className="h-100">
              <Card.Img
                variant="top"
                src={recipe.imageUrl}
                alt={recipe.name}
                style={{ height: "180px", objectFit: "cover" }}
              />
              <Card.Body>
                <Card.Title>{recipe.name}</Card.Title>
                <Card.Subtitle className="mb-2 text-muted">
                  <strong>Cuisine Type:</strong> {recipe.cuisineType}
                </Card.Subtitle>
                <Card.Text>
                  <strong>Ingredients:</strong> <Link to={`/recipe/${recipe._id}`}>See Recipe</Link>
                  <br />
                  <strong>Instructions:</strong> <Link to={`/recipe/${recipe._id}`}>See Recipe</Link>
                </Card.Text>
                <Button
                  variant="danger"
                  onClick={() => handleDelete(recipe._id)}
                >
                  Delete
                </Button>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  );
};

export default RecipeList;
