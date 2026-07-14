import { Link } from "react-router-dom";

export function NothingHere(){
  return(
    <>
      <p>Here is nothing...</p>
      <p>You should get back to the <Link to="/">main page</Link></p>
    </>
  );
}