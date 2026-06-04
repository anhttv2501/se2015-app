import { useParams } from "react-router-dom";
import { movies } from "../data";


function ViewBai4() {
    const { id } = useParams();
    const movie=movies.find((m)=>m.id===Number(id))
    console.log(movie);
  return (
    <div>
        <h2>Showtimes for Movie ID: {id}<br/>
        title:{movie.title}<br/>
        duration:{movie.duration}
        </h2>
    </div>
  )
}

export default ViewBai4