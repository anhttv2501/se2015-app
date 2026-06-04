import { Card, Button, Row, Col } from "react-bootstrap";
import { movies } from "../data";
import { useState } from "react";
import {useNavigate} from 'react-router-dom';
function Bai4() {
  const [selectedMovie, setSelectedMovie] = useState({});
  const [show,setShow]=useState(null);

  const navigate = useNavigate();

  const handleSelected=(movie)=>{
       setShow(true);
       setSelectedMovie(movie);
  }
  const handleViewShowtime = (movieId) => {
    navigate(`/detail/${movieId}`); 
  };

  return (
    <>
      <Row>
        <h2 className="mt-3 text-center">Movies</h2>
      </Row>
      <Row>
        {movies?.map((m) => (
          <Col key={m.id} md={4} sm={6}>
            <Card className="p-3 mb-3">
              <Card.Title>
                <h4>{m.title}</h4>
              </Card.Title>
              <p>
                <strong>Duration</strong>: {m.duration}
              </p>
              <p>
                <strong>Direactor</strong>: {m.director}
              </p>
              <p>
                <strong>Rating</strong>: {m.rating}
              </p>
              <Button
                onClick={() => handleSelected(m)}
                style={{ width: 150,marginBottom:20 }}
                variant="primary"
              >
                View Showtimes
              </Button>
              <Button
                variant="primary"
                size="sm"
                style={{ width: 150 }}
                onClick={() => handleViewShowtime(m.id)}
              >
                To View Showtimes
              </Button>

            </Card>
          </Col>
        ))}
      </Row>
      <Row>
        {show && (
          <div>
            <h3>Showtimes: <br/>
            <p><b>Title:</b>{selectedMovie.title}</p>
            <p>
                <strong>Duration</strong>: {selectedMovie.duration}
              </p>
              <p>
                <strong>Direactor</strong>: {selectedMovie.director}
              </p>
              <p>
                <strong>Rating</strong>: {selectedMovie.rating}
              </p>
            </h3>
          </div>
        )}
      </Row>
    </>
  );
}

export default Bai4;
