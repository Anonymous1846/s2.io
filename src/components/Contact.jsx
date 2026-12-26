import { useRef, useState } from 'react';
import { m } from 'framer-motion';
import emailjs from '@emailjs/browser';
import useTitle from '../hooks/useTitle';

const Contact = () => {
  useTitle('Sharath Sunil | Contact');
  const form = useRef();
  const [sending, setSending] = useState(false);
  const [success, setSuccess] = useState(false);
  const [failure, setFailure] = useState(false);
  const [errors, setErrors] = useState({});

  const validate = () => {
    const formData = new FormData(form.current);
    const name = formData.get('from_name')?.trim();
    const email = formData.get('from_email')?.trim();
    const subject = formData.get('subject')?.trim();
    const message = formData.get('message')?.trim();
    const newErrors = {};

    if (!name || name.length < 2) newErrors.from_name = 'Name must be at least 2 characters.';
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) newErrors.from_email = 'Please enter a valid email address.';
    if (!subject || subject.length < 2) newErrors.subject = 'Subject is required.';
    if (!message || message.length < 10) newErrors.message = 'Message must be at least 10 characters.';
    if (message && message.length > 2000) newErrors.message = 'Message must be under 2000 characters.';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const sendEmail = (e) => {
    e.preventDefault();
    setSuccess(false);
    setFailure(false);
    if (!validate()) return;

    // Honeypot: hidden field only bots fill. Pretend success, send nothing.
    if (new FormData(form.current).get('website')) {
      setSuccess(true);
      form.current.reset();
      return;
    }

    setSending(true);
    emailjs
      .sendForm(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        form.current,
        { publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY }
      )
      .then(
        () => { setSuccess(true); setSending(false); form.current.reset(); setErrors({}); },
        () => { setFailure(true); setSending(false); },
      );
  };

  const inputClass = "w-full rounded-lg py-3 px-4 bg-neon-dark/60 border border-neon-green/20 text-gray-300 text-sm font-mono outline-none placeholder-gray-600 focus:border-neon-green focus:shadow-neon-green transition-all duration-300";

  return (
    <div className="grid sm:grid-cols-2 items-start gap-16 p-4 mx-auto max-w-4xl">
      {/* Left panel */}
      <m.div
        initial={{ x: -60, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        <span className="font-mono text-sm text-neon-green">{'// contact'}</span>
        <h1 className="text-3xl font-mono font-bold mt-2 neon-text-cyan">Let&apos;s Talk</h1>
        <div className="w-16 h-[1px] bg-gradient-to-r from-neon-cyan to-transparent mt-3 mb-6"></div>

        <p className="text-gray-400 text-sm font-mono mb-8">
          <span className="text-neon-green">$</span> echo &quot;Want to catch up for coffee?&quot;
        </p>

        <div className="cyber-card rounded-lg p-4">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-lg flex items-center justify-center bg-neon-cyan/10 border border-neon-cyan/30">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="18px"
                height="18px"
                fill="#00d4ff"
                viewBox="0 0 479.058 479.058"
                aria-hidden="true"
              >
                <path
                  d="M434.146 59.882H44.912C20.146 59.882 0 80.028 0 104.794v269.47c0 24.766 20.146 44.912 44.912 44.912h389.234c24.766 0 44.912-20.146 44.912-44.912v-269.47c0-24.766-20.146-44.912-44.912-44.912zm0 29.941c2.034 0 3.969.422 5.738 1.159L239.529 264.631 39.173 90.982a14.902 14.902 0 0 1 5.738-1.159zm0 299.411H44.912c-8.26 0-14.971-6.71-14.971-14.971V122.615l199.778 173.141c2.822 2.441 6.316 3.655 9.81 3.655s6.988-1.213 9.81-3.655l199.778-173.141v251.649c-.001 8.26-6.711 14.97-14.971 14.97z"
                />
              </svg>
            </div>
            <a href="mailto:sharath2546@gmail.com" className="font-mono text-sm text-neon-cyan hover:text-neon-green transition-colors">
              sharath2546@gmail.com
            </a>
          </div>
        </div>
      </m.div>

      {/* Right panel - Form */}
      <m.form
        ref={form}
        onSubmit={sendEmail}
        className="space-y-4"
        initial={{ x: 60, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        noValidate
      >
        <div className="cyber-card rounded-lg p-6">
          {/* Terminal header */}
          <div className="flex items-center gap-2 mb-4 pb-3 border-b border-neon-green/10">
            <div className="w-2 h-2 rounded-full bg-red-500"></div>
            <div className="w-2 h-2 rounded-full bg-yellow-500"></div>
            <div className="w-2 h-2 rounded-full bg-neon-green"></div>
            <span className="ml-2 text-xs font-mono text-gray-500">contact_form.sh</span>
          </div>

          <div className="space-y-3">
            <div>
              <label htmlFor="from_name" className="block font-mono text-xs text-neon-green mb-1">name:</label>
              <input id="from_name" type="text" placeholder="John Doe" name="from_name" required minLength={2} maxLength={100} className={inputClass} />
              {errors.from_name && <p className="text-red-400 text-xs mt-1 font-mono">{errors.from_name}</p>}
            </div>
            <div>
              <label htmlFor="from_email" className="block font-mono text-xs text-neon-green mb-1">email:</label>
              <input id="from_email" type="email" placeholder="john@example.com" name="from_email" required className={inputClass} />
              {errors.from_email && <p className="text-red-400 text-xs mt-1 font-mono">{errors.from_email}</p>}
            </div>
            <div>
              <label htmlFor="subject" className="block font-mono text-xs text-neon-green mb-1">subject:</label>
              <input id="subject" type="text" placeholder="Re: Collaboration" name="subject" required minLength={2} maxLength={200} className={inputClass} />
              {errors.subject && <p className="text-red-400 text-xs mt-1 font-mono">{errors.subject}</p>}
            </div>
            <div>
              <label htmlFor="message" className="block font-mono text-xs text-neon-green mb-1">message:</label>
              <textarea id="message" placeholder="Your message here..." name="message" required minLength={10} maxLength={2000} rows={5} className={inputClass} />
              {errors.message && <p className="text-red-400 text-xs mt-1 font-mono">{errors.message}</p>}
            </div>
          </div>

          <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />

          <button
            type="submit"
            disabled={sending}
            className="mt-4 w-full font-mono text-sm py-3 px-5 rounded-lg border border-neon-green/50 text-neon-green bg-neon-green/5 hover:bg-neon-green/15 hover:shadow-neon-green disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300"
          >
            {sending ? '> sending...' : '> send_message()'}
          </button>

          {success && (
            <p className="text-neon-green text-sm font-mono mt-3 text-center" role="alert">
              [SUCCESS] Message transmitted successfully.
            </p>
          )}
          {failure && (
            <p className="text-red-400 text-sm font-mono mt-3 text-center" role="alert">
              [ERROR] Transmission failed. Please retry.
            </p>
          )}
        </div>
      </m.form>
    </div>
  );
};

export default Contact;
