function Contact() {
  return (
    <section id="contacto" className="container py-5">

      <h2 className="text-center mb-4">
        Contacto
      </h2>

      <div className="row justify-content-center">

        <div className="col-md-8 col-lg-20">

          <div className="p-4 shadow rounded contact-card">

            <div className="mb-3">
              <label className="form-label">Nombre</label>
              <input type="text" className="form-control" />
            </div>

            <div className="mb-3">
              <label className="form-label">Correo</label>
              <input type="email" className="form-control" />
            </div>

            <div className="mb-3">
              <label className="form-label">Mensaje</label>
              <textarea className="form-control" rows="4"></textarea>
            </div>

            <button className="btn btn-primary w-100">
              Enviar mensaje
            </button>

          </div>

        </div>

      </div>

    </section>
  );
}

export default Contact;