import videoBg from "../assets/pro1.mp4";
import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="home">

      <video autoPlay loop muted playsInline className="background-video">
        <source src={videoBg} type="video/mp4" />
      </video>

      <div className="content">

        <div className="buttons">

          <Link to="/login">
            <button>Login</button>
          </Link>

          <Link to="/signup">
            <button>Signup</button>
          </Link>

        </div>

      </div>

    </div>
  );
}

export default Home;