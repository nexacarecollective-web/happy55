import { useState } from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

export default function Contact() {
  const [status, setStatus] = useState(null);

  const handleSubmit = async (event) => {
    event.preventDefault();
    const form = event.target;
    const data = new FormData(form);

    try {
      const response = await fetch('https://formspree.io/f/mwkgrqnn', {
        method: 'POST',
        headers: {
          'Accept': 'application/json',
        },
        body: data,
      });
      if (response.ok) {
        setStatus('SUCCESS');
        form.reset();
      } else {
        setStatus('ERROR');
      }
    } catch {
      setStatus('ERROR');
    }
  };

  return (
    <div>
      <Navbar />
      <main className="p-6">
        <h1 className="text-3xl font-bold">Contact Us</h1>
        <form onSubmit={handleSubmit} className="mt-4 space-y-4 max-w-md">
          <input type="text" name="name" placeholder="Your Name" required className="border p-2 w-full" />
          <input type="email" name="email" placeholder="Your Email" required className="border p-2 w-full" />
          <textarea name="message" placeholder="Your Message" required className="border p-2 w-full"></textarea>
          <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded">Send</button>
        </form>
        {status === 'SUCCESS' && <p className="text-green-600 mt-4">Thanks for your message!</p>}
        {status === 'ERROR' && <p className="text-red-600 mt-4">Oops! There was an error.</p>}
      </main>
      <Footer />
    </div>
  )
}