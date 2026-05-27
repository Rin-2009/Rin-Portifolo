import "./Files_css/Rin_Portifolo.css";
import programmer from "../assets/programmer.png";

function AboutMe() {
  return (
    <>
      <section className=" container-lg mb-5" style={{ marginTop: "200px" }}>
        <div className=" d-flex align-items-center justify-content-center overflow-hidden">
          <h6
            className=" fs-6 text-center mb-5 d-flex align-items-center"
            style={{ paddingBottom: "100px" }}
          >
            ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
            <span
              className=" fs-2 fw-medium me-4 ms-4"
              style={{ fontFamily: "cursive" }}
            >
              ABOUT ME
            </span>
            ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
          </h6>
        </div>
        <div className=" row g-1">
          <div className=" col-md-6">
            <img
              src={programmer}
              alt=""
              className=" img-fluid object-fit-cover rounded"
              style={{
                width: "500px",
                border: "2px solid  rgba(255, 2, 124, 0.428)",
              }}
            />
          </div>
          <div className=" col-md-6">
            <p
              className=" lead fs-5"
              style={{ letterSpacing: "1.7px", lineHeight: "70px" }}
            >
              I'm a frontend developer focused on building modern, responsive,
              and visually clean interfaces. I enjoy turning ideas into
              interactive experiences using React, JavaScript, and creative UI
              design. Currently improving my skills through real projects and
              continuous learning.
            </p>

            <div className=" row g-1 justify-content-center d-flex gap-5 mt-3">
              <div className=" col-md-3">
                <div className="card card-back">
                  <div className="card-body text-center">
                    <i className="fa-solid fa-book-open mb-3 fs-5"></i>
                    <h5 className=" fs-6">02+ Years Learning</h5>
                  </div>
                </div>
              </div>
              <div className=" col-md-3">
                <div className="card card-back">
                  <div className="card-body text-center">
                    <i className="fa-solid fa-code mb-3 fs-5"></i>
                    <h5 className=" fs-6">10+ Strong Projects</h5>
                  </div>
                </div>
              </div>
              <div className=" col-md-3">
                <div className="card card-back">
                  <div className="card-body text-center">
                    <i className="fa-solid fa-chart-line mb-3 fs-5"></i>
                    <h5 className=" fs-6">Continuoes Learning</h5>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default AboutMe;
