import { Link } from "react-router-dom";
import './Nothing.css'

export function NothingHere(){
  return(
    <>
      <p>Here is nothing...</p>
      <p>You should get back to the <Link className="home-link" to="/about-tabs-react/">main page</Link></p>
    </>
  );
}