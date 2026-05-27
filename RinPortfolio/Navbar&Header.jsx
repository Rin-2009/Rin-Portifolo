import img_gojo2 from "../assets/img_gojo2.png";
import "./Files_css/Rin_Portifolo.css";

export default function NavbarAndHeader() {
  return (
    <div>
      <nav
        className="navbar navbar-expand-lg fixed-top"
        style={{
          backdropFilter: "blur(20px)",
          background: "rgba(15,23,42,.45)",
          borderBottom: "1px solid rgba(255, 2, 124, 0.428)",
        }}
      >
        {" "}
        <div className="container py-2">
          <div className=" d-flex gap-2 align-items-center navStar1">
            <span className=" fs-2" style={{ color: "#07029a" }}>
              ✦
            </span>
            <span
              className=" fs-2 navStar2"
              style={{ color: "rgba(255, 2, 124, 0.428)" }}
            >
              ✦
            </span>
            <a
              className="navbar-brand fw-bold fs-2"
              href="#"
              style={{
                color: "#DDD6FE",
                letterSpacing: "2px",
                fontFamily: "cursive",
              }}
            >
              Rin
            </a>
          </div>

          <div className="collapse navbar-collapse justify-content-center">
            <ul className="navbar-nav gap-4">
              <li className="nav-item">
                <a className="nav-link text-light" href="#about">
                  About
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link text-light" href="#projects">
                  Projects
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link text-light" href="#skills">
                  Skills
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link text-light" href="#contact">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          <i className="fa-solid fa-gear fs-4 ms-3"></i>
        </div>
      </nav>

      <header className="container min-vh-100 pt-5">
        <div className="row align-items-center w-100 gy-5">
          <div className="col-lg-7">
            <h1
              style={{ color: "#8B5CF6", letterSpacing: "5px" }}
              className="text-uppercase fw-semibold fs-1 mb-4 mt-5 move-text1"
            >
              Frontend Developer
            </h1>
            <h5
              className="display-2 fw-bold mb-4 fs-4 move-text2"
              style={{ lineHeight: "1.1" }}
            >
              Building interfaces with precision and purpose
            </h5>
            <p
              className="lead mb-4 move-text3"
              style={{ color: "#94A3B8", maxWidth: "650px" }}
            >
              Calm design. Clear structure. Strong execution. Crafting modern
              web experiences while growing through every project
            </p>
            <div className="d-flex gap-3 mt-5">
              <button
                className="btn px-4 py-3 rounded-pill move-btn1"
                style={{ background: "#1E3A8A", color: "white" }}
              >
                Explore Projects
              </button>
              <button className="btn btn-outline-light rounded-pill px-4 py-3 move-btn2">
                Contact
              </button>
            </div>
          </div>

          <div
            className="col-lg-5 position-relative rotating-border"
            style={{ marginTop: "100px" }}
          >
            {/* صورة Gojo */}
            <div
              style={{
                backgroundImage: `url(${img_gojo2})`,
                backgroundRepeat: "no-repeat",
                backgroundSize: "cover",
                backgroundPosition: "center",
                height: "500px",
                width: "100%",
                borderRadius: "24px",
                position: "relative",
                zIndex: 1,
              }}
              className="img-gojo"
            />

            <span className="star_1">✦</span>

            <span className="star_2">✦</span>

            <span className="star_3">✦</span>
          </div>
        </div>
      </header>

      <div className=" justify-content-center align-items-center d-flex mt-5">
        ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
        <span className=" fs-5 ms-4">✧</span>
        <span className=" fs-1 ms-3 me-3" style={{ color: "#3655a9" }}>
          ✦
        </span>
        <span className=" fs-5 me-4">✧</span>
        ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
      </div>
    </div>
  );
}
