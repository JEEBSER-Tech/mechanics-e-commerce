import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function HomePage() {
  return (
    <div className="bg-daek" style={{ minHeight: "100vh" }}>
      <Navbar />

      {/* HERO SECTION */}
      <section className="position-relative mb-5">
        <Image
          src="/hero.jpg"
          width={800}
          height={7000}
          alt="Car Repair"
          className="img-fluid w-100"
          style={{ objectFit: "cover", maxHeight: "500px" }}
        />

       
      </section>

      {/* FEATURES SECTION */}
      <section className="container my-5">
        <h2 className="text-center mb-4">Why Choose Our Platform?</h2>

        <div className="row text-center">
          <div className="col-md-4 mb-4">
            <i className="bi bi-tools fs-1 text-primary"></i>
            <h4 className="mt-3">Expert Mechanics</h4>
            <p>Certified, experienced, and trusted mechanics at your service.</p>
          </div>

          <div className="col-md-4 mb-4">
            <i className="bi bi-alarm fs-1 text-primary"></i>
            <h4 className="mt-3">Fast Booking</h4>
            <p>Book car repair services within minutes using our platform.</p>
          </div>

          <div className="col-md-4 mb-4">
            <i className="bi bi-shield-check fs-1 text-primary"></i>
            <h4 className="mt-3">Reliable & Secure</h4>
            <p>Your data and repair services are handled safely and professionally.</p>
          </div>
        </div>
      </section>

      {/* SERVICES SECTION */}
      <section className="container my-5">
        <h2 className="text-center mb-4">Our Services</h2>

        <div className="row g-4">
          <div className="col-md-4">
            <div className="card shadow-sm">
              <Image
                src="/service1.jpg"
                width={400}
                height={280}
                className="card-img-top"
                alt="Engine Repair"
              />
              <div className="card-body">
                <h5 className="card-title">Engine Repair</h5>
                <p className="card-text">
                  Complete diagnostic and engine fixing by certified mechanics.
                </p>
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card shadow-sm">
              <Image
                src="/service2.jpg"
                width={400}
                height={280}
                className="card-img-top"
                alt="Brake Service"
              />
              <div className="card-body">
                <h5 className="card-title">Brake Service</h5>
                <p className="card-text">
                  Reliable brake inspection, replacement, and maintenance.
                </p>
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card shadow-sm">
              <Image
                src="/service3.jpg"
                width={400}
                height={280}
                className="card-img-top"
                alt="Car Diagnosis"
              />
              <div className="card-body">
                <h5 className="card-title">Car Diagnosis</h5>
                <p className="card-text">
                  Full car scanning to detect and fix issues before they grow.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CHOOSE US SECTION */}
      <section className="container my-5">
        <div className="row align-items-center">
          <div className="col-md-6 mb-4">
            <Image
              src="/mechanic.jpg"
              width={600}
              height={400}
              className="img-fluid rounded-3 shadow-sm"
              alt="Professional Mechanic"
            />
          </div>
          

          <div className="col-md-6">
            <h2 className="mb-3">Why Customers Trust Us</h2>
            <ul className="list-group">
              <li className="list-group-item">✔ Over 5 years experience</li>
              <li className="list-group-item">✔ Professional and reliable services</li>
              <li className="list-group-item">✔ Mobile mechanics available</li>
              <li className="list-group-item">✔ We handle every car model</li>
            </ul>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
