import { useState } from "react";
import { Container, Row, Col, Form, Button, Alert } from "react-bootstrap";
import axios from "axios";
const AddRecipe = () => {
  const [name, setName] = useState("");
  const [cuisineType, setCuisineType] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [ingredients, setIngredients] = useState("");
  const [instructions, setInstructions] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = {
      name,
      cuisineType,
      imageUrl,
      ingredients,
      instructions:instructions.split("\n").map(line => line.trim()),
    };

    try {
      await axios.post("https://recipe-organiser-backend.onrender.com/recipe", data);
      setSuccess("Recipe Added successfully");
      setError("");
      setName("");
      setCuisineType("");
      setImageUrl("");
      setIngredients("");
      setInstructions("");
    } catch (error) {
      setError(`Failed to add recipe: ${error.response?.data?.message || error.message}`);
      setSuccess("");
    }
  };
  return (
    <Container className="my-5">
      <h3 className="mb-4 fw-bold">Add Recipe</h3>
      {success && <Alert variant="success">{success}</Alert>}
      {error && <Alert variant="danger">{error}</Alert>}
      <Row>
        <Col md={6}>
          <Form onSubmit={handleSubmit}>
            {error}
            <Form.Group className="mb-3" controlId="formName">
              <Form.Label>Name</Form.Label>
              <Form.Control
                type="text"
                name="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter recipe name"
                required
              />
            </Form.Group>

            <Form.Group className="mb-3" controlId="formCuisine">
              <Form.Label>Cuisine Type</Form.Label>
              <Form.Control
                type="text"
                name="cuisine"
                value={cuisineType}
                onChange={(e) => setCuisineType(e.target.value)}
                placeholder="e.g. Italian, Indian, Chinese"
                required
              />
            </Form.Group>

            <Form.Group className="mb-3" controlId="formImage">
              <Form.Label>Image Link</Form.Label>
              <Form.Control
                type="text"
                name="image"
                value={imageUrl}
                onChange={(e) => setImageUrl(e.target.value)}
                placeholder="Enter image URL"
              />
            </Form.Group>

            <Form.Group className="mb-3" controlId="formIngredients">
              <Form.Label>Ingredients</Form.Label>
              <Form.Control
                as="textarea"
                rows={3}
                name="ingredients"
                value={ingredients}
                onChange={(e) => setIngredients(e.target.value)}
                placeholder="List all ingredients"
              />
            </Form.Group>

            <Form.Group className="mb-3" controlId="formInstructions">
              <Form.Label>Instructions</Form.Label>
              <Form.Control
                as="textarea"
                rows={3}
                value={instructions}
                onChange={(e) => setInstructions(e.target.value)}
                name="instructions"
                placeholder="Write cooking instructions"
              />
            </Form.Group>

            <Button variant="primary" type="submit">
              Submit
            </Button>
          </Form>
        </Col>
      </Row>
    </Container>
  );
};
export default AddRecipe;
