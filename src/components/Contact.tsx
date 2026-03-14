const Contact = () => {
  return (
    <section id="contact" className="bg-gray-100 py-20 px-6">
      <div className="container mx-auto text-center">
        <h2 className="text-3xl font-bold mb-4">Contact Me</h2>
        <p className="text-lg text-gray-700">
          Feel free to reach out to me at{" "}
          <a href="mailto:email@example.com" className="text-blue-600 hover:underline">
            email@example.com
          </a>
        </p>
      </div>
    </section>
  );
};

export default Contact;
