import { useState } from 'react';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet';

const container = (delay) => ({
  hidden: { x: -100, opacity: 0 },
  visible: {
    x: 0,
    opacity: 1,
    transition: { duration: 2, delay: delay },
  },
});

const Contact = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState(false);
  const [messageText, setMessageText] = useState('');

  const handleSubmit = async (event) => {
    event.preventDefault();
    const formData = new FormData();
    formData.append('name', name);
    formData.append('email', email);
    formData.append('subject', subject);
    formData.append('message', message);

    try {
      const response = await fetch('https://formspree.io/f/mwkgykrw', {
        method: 'POST',
        body: formData,
        mode: 'no-cors',
  headers: {
    'Content-Type': 'application/json',
  },
      });
      console.log(response.ok)
      if (response.ok) {
        setSuccess(true);
        setError(false);
        setMessageText('Message sent successfully!');
      } else {
        setError(true);
        setSuccess(false);
        setMessageText('Error sending message. Please try again.');
      }
    } catch (error) {
      setError(true);
      setSuccess(false);
      setMessageText('Error sending message. Please try again.');
    }
  };

  return (
    <div className="grid sm:grid-cols-2 items-start gap-16 p-4 mx-auto max-w-4xl font-[sans-serif]">
      <Helmet>
        <title>Sharath Sunil | Contact</title>
        </Helmet>
      <motion.div
        variants={container(0)}
        initial="hidden"
        animate="visible"
      >
        <h1 className="text-gray-400 text-3xl font-extrabold">Let's Talk</h1>
        <p className="text-gray-400 text-sm mt-4">
          Want to catch up for coffee?
        </p>
        <div className="mt-12">
          <ul className="mt-4">
            <li className="flex items-center">
              <div className="h-10 w-10 rounded-full flex items-center justify-center shrink-0">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="20px"
                  height="20px"
                  fill="#007bff"
                  viewBox="0 0 479.058 479.058"
                >
                  <path
                    d="M434.146 59.882H44.912C20.146 59.882 0 80.028 0 104.794v269.47c0 24.766 20.146 44.912 44.912 44.912h389.234c24.766 0 44.912-20.146 44.912-44.912v-269.47c0-24.766-20.146-44.912-44.912-44.912zm0 29.941c2.034 0 3.969.422 5.738 1.159L239.529 264.631 39.173 90.982a14.902 14.902 0 0 1 5.738-1.159zm0 299.411H44.912c-8.26 0-14.971-6.71-14.971-14.971V122.615l199.778 173.141c2.822 2.441 6.316 3.655 9.81 3.655s6.988-1.213 9.81-3.655l199.778-173.141v251.649c-.001 8.26-6.711 14.97-14.971 14.97z"
                    data-original="#000000"
                  />
                </svg>
              </div>
              <a href="mailto:sharath2546@gmail.com" className="text-[#007bff] text-sm ml-4">
                <strong>sharath2546@gmail.com</strong>
              </a>
            </li>
          </ul>
        </div>
      </motion.div>
      <motion.form onSubmit={handleSubmit} className="ml-auto space-y-4"
        initial={{ x: 100, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
transition={{ duration: 1, delay: 0.5 }}
      >
        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={(event) => setName(event.target.value)}
          className="w-full rounded-md py-3 px-4 border border-gray-300 bg-transparent text-gray-400 text-sm outline-none focus:bg-transparent focus:border-blue-500"
        />
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          className="w-full rounded-md py-3 px-4 border border-gray-300 bg-transparent text-gray-400 text-sm outline-none focus:bg-transparent focus:border-blue-500"
        />
        <input
          type="text"
          placeholder="Subject"
          value={subject}
          onChange={(event) => setSubject(event.target.value)}
          className="w-full rounded-md py-3 px-4 border border-gray-300 bg-transparent text-gray-400 text-sm outline-none focus:bg-transparent focus:border-blue-500"
        />
        <textarea
          type="email"
          placeholder="Write your thoughts"
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          rows={6}
          className="w-full rounded-md px-4 py-3 border border-gray-300 bg-transparent text-gray-400 text-sm outline-none focus:bg-transparent focus:border-blue-500"
          
        />
        <button type="submit" className="text-white bg-gradient-to-br from-green-400 to-blue-600 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-green-200 dark:focus:ring-green-800 font-medium rounded-lg text-sm px-5 py-2.5 text-center me-2 mb-2">Send Message</button>
        {success && (
          <div className="bg-green-100 border border-green-500 text-green-700 px-4 py-3 rounded relative" role="alert">
            <strong className="font-bold">{messageText}</strong>
          </div>
        )}
        {error && (
          <div className="border border-red-500 text-red-700 px-4 py-3 rounded relative" role="alert">
            <strong className="font-bold">{messageText}</strong>
          </div>
        )}
      </motion.form>
    </div>
  );
};

export default Contact;