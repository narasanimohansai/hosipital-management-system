export default function Contact() {
  return (
    <div className="page-transition" style={{ maxWidth: '600px', margin: '2rem auto' }}>
      <div className="glass-panel" style={{ padding: '3rem' }}>
        <h2 style={{ marginBottom: '2rem' }}>Contact Us</h2>
        <form>
          <div className="input-group">
            <label className="input-label">Name</label>
            <input type="text" className="input-field" placeholder="John Doe" />
          </div>
          <div className="input-group">
            <label className="input-label">Email</label>
            <input type="email" className="input-field" placeholder="john@example.com" />
          </div>
          <div className="input-group">
            <label className="input-label">Message</label>
            <textarea className="input-field" rows="4" placeholder="How can we help you?"></textarea>
          </div>
          <button type="button" className="btn btn-primary" style={{ width: '100%', marginTop: '1rem' }}>
            Send Message
          </button>
        </form>
      </div>
    </div>
  );
}
