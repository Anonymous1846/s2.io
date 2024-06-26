import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet';
import emailjs from '@emailjs/browser';

const container = (delay) => ({
  hidden: { x: -100, opacity: 0 },
  visible: {
    x: 0,
    opacity: 1,
    transition: { duration: 2, delay: delay },
  },
});

const Contact = () => {
  const form = useRef();
  const [sending, setSending] = useState(false);
  const [success, setSuccess] = useState(false);
  const [failure, setFailure] = useState(false);

  const sendEmail = (e) => {
    e.preventDefault();
    setSending(true);

    emailjs
     .sendForm('service_lqmnkrh', 'template_yxn5mdm', form.current, {
        publicKey: 'kbT2UO9_fpoCoI2go',
      })
     .then(
        () => {
          console.log('SUCCESS!');
          setSuccess(true);
          setSending(false);
          clearForm()
        },
        (error) => {
          console.log('FAILED...', error);
          setFailure(true);
          setSending(false);
        },
      );
  };
  const clearForm =()=>{
      form.current.reset()
  }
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
      <motion.form ref={form} onSubmit={sendEmail} className="ml-auto space-y-4"
        initial={{ x: 100, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 1, delay: 0.5 }}
      >
        <input
          type="text"
          placeholder="Name"
          name="from_name"
          className="w-full rounded-md py-3 px-4 border border-gray-300 bg-transparent text-gray-400 text-sm outline-none focus:bg-transparent focus:border-blue-500"
        />
       <input
          type="email"
          placeholder="Email"
          name="from_email"
          className="w-full rounded-md py-3 px-4 border border-gray-300 bg-transparent text-gray-400 text-sm outline-none focus:bg-transparent focus:border-blue-500"
        />
        <input
          type="text"
          placeholder="Subject"
          name="subject"
          className="w-full rounded-md py-3 px-4 border border-gray-300 bg-transparent text-gray-400 text-sm outline-none focus:bg-transparent focus:border-blue-500"
        />
        <textarea
          type="text"
          placeholder="Message"
          name="message"
          rows={5}
          className="w-full rounded-md py-3 px-4 border border-gray-300 bg-transparent text-gray-400 text-sm outline-none focus:bg-transparent focus:border-blue-500"
        />
        <button
          type="submit"
          className="text-white bg-gradient-to-r from-cyan-500 to-blue-500 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-cyan-300 dark:focus:ring-cyan-800 font-medium rounded-lg text-sm px-5 py-2.5 text-center me-2 mb-2"
          disabled={sending}
        >
          {sending? 'Sending...' : 'Send Message'}
        </button>
        {success && (
          <p className="text-green-500 text-sm">Email sent successfully!</p>
        )}
        {failure && (
          <p className="text-red-500 text-sm">Failed to send email. Please try again later.</p>
        )}
      </motion.form>
    </div>
  );
};

export default Contact;