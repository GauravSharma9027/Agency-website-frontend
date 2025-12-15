// ...existing code...
import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom"

const SOCIALS = [
    { id: "linkedin", label: "LinkedIn", href: "#", svg: (<svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden><path d="M4.98 3.5C4.98 4.6 4.08 5.5 2.98 5.5S0.98 4.6 0.98 3.5 1.88 1.5 2.98 1.5 4.98 2.4 4.98 3.5zM0 8h6v16H0V8zm8.5 0h5.7v2.2h.1c.8-1.5 2.8-3 5.9-3 6.3 0 7.5 4.1 7.5 9.4V24h-6V15.6c0-2-0.04-4.6-2.8-4.6-2.8 0-3.2 2.1-3.2 4.4V24h-6V8z" /></svg>) },
    { id: "twitter", label: "Twitter", href: "#", svg: (<svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden><path d="M23 3a10.9 10.9 0 0 1-3.14 1.53A4.48 4.48 0 0 0 22.43.36 9.15 9.15 0 0 1 19.6 1c-1.54-1.8-4.7-1.9-6.49-.3C10.4 2 10.1 2.6 8 2.3 4.5 1.8 2 4.2 2 .9 1.7.5 1.5.3 1.4.2 1.3 1 3.2 5.8 6.2c.2.5.5.9.9 1.3C7.3 9.1 6 8.8 4.6 8.4 5 8.7 5.5 9 6 9.3 5 9.3 4 9 3 9.3 4.4 11 6 12 8 12.1 5.2 13.8 1.6 13.7.3 12.6 1.4 11 2 9.4 4 9.1 6 8.8 8 8.7c2.5-.1 4.9.4 6.5 2.2 1.6 1.7 2.6 3.9 2.4 6.2A10.2 10.2 0 0 0 23 3z" /></svg>) },
    { id: "instagram", label: "Instagram", href: "#", svg: (<svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden><path d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5zm5 6.3A4.7 4.7 0 1 0 16.7 13 4.7 4.7 0 0 0 12 8.3zM19.5 6a1 1 0 1 1 0 2 1 1 0 0 1 0-2z" /></svg>) },
    { id: "facebook", label: "Facebook", href: "#", svg: (<svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden><path d="M22 12a10 10 0 1 0-11.5 9.9v-7h-2.2V12h2.2V9.4c0-2.2 1.3-3.4 3.3-3.4.96 0 1.97.17 1.97.17v2.2h-1.12c-1.1 0-1.45.69-1.45 1.4V12h2.48l-.4 2.9h-2.08v7A10 10 0 0 0 22 12z" /></svg>) },
    { id: "github", label: "GitHub", href: "#", svg: (<svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden><path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.37 7.86 10.89.58.11.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.7-3.88-1.54-3.88-1.54-.53-1.34-1.3-1.7-1.3-1.7-1.06-.72.08-.71.08-.71 1.18.08 1.8 1.21 1.8 1.21 1.04 1.78 2.73 1.27 3.4.97.11-.76.41-1.27.74-1.56-2.56-.29-5.26-1.28-5.26-5.72 0-1.26.45-2.29 1.2-3.1-.12-.3-.52-1.52.11-3.17 0 0 .97-.31 3.18 1.18a11.06 11.06 0 012.9-.39c.98.01 1.97.13 2.9.39 2.21-1.49 3.18-1.18 3.18-1.18.63 1.65.23 2.87.11 3.17.75.82 1.2 1.85 1.2 3.1 0 4.45-2.71 5.43-5.29 5.71.42.36.8 1.08.8 2.17 0 1.57-.01 2.84-.01 3.23 0 .31.21.68.8.56A11.5 11.5 0 0023.5 12C23.5 5.65 18.35.5 12 .5z" /></svg>) },
];

const Footer = () => {
    const [email, setEmail] = useState("");
    const [submitting, setSubmitting] = useState(false);
    const [msg, setMsg] = useState(null); // { type, text }
    const inputRef = useRef(null);

    useEffect(() => {
        return () => {
            // cleanup if needed
        };
    }, []);

    const validateEmail = (v) => {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(String(v).toLowerCase());
    };

    const onSubscribe = async (e) => {
        e && e.preventDefault();
        if (!validateEmail(email)) {
            setMsg({ type: "error", text: "Please enter a valid email address." });
            inputRef.current?.focus();
            return;
        }
        setSubmitting(true);
        setMsg(null);
        try {
            // Replace this with real API endpoint
            const res = await fetch("/api/subscribe", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email }),
            });
            if (!res.ok) throw new Error("Network error");
            setEmail("");
            setMsg({ type: "success", text: "Subscribed! Check your inbox for confirmation." });
        } catch (err) {
            console.error(err);
            setMsg({ type: "error", text: "Subscription failed. Try again later." });
        } finally {
            setSubmitting(false);
        }
    };

    const scrollTop = () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    return (
        <footer className="bg-stone-200 dark:bg-gray-900 dark:text-gray-200 rounded-t-2xl lg:rounded-t-3xl xxl:rounded-t-4xl">
            <div className="pb-4 px-4 sm:px-6 md:px-8 pt-4">
                <div className="grid gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
                    {/* About */}
                    <div >
                        <div className="flex items-center gap-3 mb-4">
                            <div className="w-10 h-10 rounded-md bg-gradient-to-br from-indigo-500 to-pink-500 flex items-center justify-center text-white font-bold">
                                GA
                            </div>
                            <div>
                                <div className="font-semibold dark:text-white">Gaurav Sharma</div>
                                <div className="text-sm dark:text-gray-400">Digital Agency & Full-Stack Developer</div>
                            </div>
                        </div>
                        <p className="text-sm dark:text-gray-400">
                            We design and build premium web experiences — performance-first, accessible and conversion focused.
                        </p>

                        <div className="mt-6 flex gap-x-6 md:gap-3">
                            {SOCIALS.map((s) => (
                                <motion.a
                                    key={s.id}
                                    href={s.href}
                                    aria-label={s.label}
                                    whileHover={{ y: -4, scale: 1.05 }}
                                    className="p-2 rounded-md text-white bg-gray-800 hover:bg-gray-700 transition"
                                >
                                    {s.svg}
                                </motion.a>
                            ))}
                        </div>
                    </div>

                    {/* Quick Links */}
                    <nav aria-label="Quick links" className="text-sm">
                        <h4 className="font-semibold dark:text-white mb-3">Quick Links</h4>
                        <ul className="space-y-2 dark:text-gray-400">
                            <li><Link to="#home" className="dark:hover:text-white hover:text-gray-500 transition">Home</Link></li>
                            <li><Link to="#about" className="dark:hover:text-white hover:text-gray-500 transition">About</Link></li>
                            <li><Link to="#services" className="dark:hover:text-white hover:text-gray-500 transition">Services</Link></li>
                            <li><Link to="#projects" className="dark:hover:text-white hover:text-gray-500 transition">Projects</Link></li>
                            <li><Link to="#team" className="dark:hover:text-white hover:text-gray-500 transition">Team</Link></li>
                            <li><Link to="#testimonials" className="dark:hover:text-white hover:text-gray-500 transition">Testimonials</Link></li>
                            <li><Link to="#contact" className="dark:hover:text-white hover:text-gray-500 transition">Contact</Link></li>
                        </ul>
                    </nav>

                    {/* Services Links */}
                    <div className="text-sm">
                        <h4 className="font-semibold dark:text-white mb-3">Services</h4>
                        <ul className="space-y-2 dark:text-gray-400">
                            <li><Link to="/services" className="dark:hover:text-white hover:text-gray-500 transition">Web Development</Link></li>
                            <li><Link to="/services" className="dark:hover:text-white hover:text-gray-500 transition">Mobile Apps</Link></li>
                            <li><Link to="/services" className="dark:hover:text-white hover:text-gray-500 transition">UI / UX</Link></li>
                            <li><Link to="/services" className="dark:hover:text-white hover:text-gray-500 transition">SEO</Link></li>
                            <li><Link to="/services" className="dark:hover:text-white hover:text-gray-500 transition">Digital Marketing</Link></li>
                        </ul>
                    </div>

                    {/* Contact & Newsletter */}
                    <div>
                        <h4 className="font-semibold dark:text-white mb-3">Contact</h4>
                        <div className="text-sm dark:text-gray-400 space-y-2">
                            <div>
                                <div className="font-medium dark:text-gray-300">Address</div>
                                <Link to="https://www.google.com/maps" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-gray-500 dark:hover:text-white transition">123 Startup Lane, Bengaluru, India</Link>
                            </div>
                            <div>
                                <div className="font-medium dark:text-gray-300">Phone</div>
                                <Link to="tel:+911234567890" className="text-gray-400 hover:text-gray-500 dark:hover:text-white transition">+91 12345 67890</Link>
                            </div>
                            <div>
                                <div className="font-medium dark:text-gray-300">Email</div>
                                <Link to="mailto:hello@youragency.com" className="text-gray-400 hover:text-gray-500 dark:hover:text-white transition">hello@youragency.com</Link>
                            </div>
                        </div>

                        <form onSubmit={onSubscribe} className="mt-6">
                            <label htmlFor="newsletter" className="sr-only">Email address</label>
                            <div className="flex gap-2">
                                <input
                                    id="newsletter"
                                    ref={inputRef}
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="Your email"
                                    className="w-full rounded-md px-3 py-2 bg-gray-800 border border-gray-700 placeholder-gray-400 text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
                                    aria-invalid={msg?.type === "error"}
                                />
                                <motion.button
                                    whileHover={{ scale: 1.03 }}
                                    type="submit"
                                    disabled={submitting}
                                    className="inline-flex items-center px-4 py-2 bg-blue-500 text-white rounded-md text-sm font-medium disabled:opacity-60"
                                >
                                    {submitting ? "Sending…" : "Subscribe"}
                                </motion.button>
                            </div>

                            <AnimatePresence>
                                {msg && (
                                    <motion.p initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className={`mt-2 text-sm ${msg.type === "error" ? "text-red-400" : "text-green-400"}`}>
                                        {msg.text}
                                    </motion.p>
                                )}
                            </AnimatePresence>
                        </form>
                    </div>
                </div>
            </div>

            {/* Bottom strip */}
            <div className="border-t border-gray-800">
                <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col md:flex-row items-center justify-between gap-4 text-sm dark:text-gray-400">
                    <div>© {new Date().getFullYear()} Gaurav Sharma. All rights reserved.</div>
                    <div className="flex items-center gap-4">
                        <Link to="/privacy" className="hover:text-white transition">Privacy Policy</Link>
                        <Link to="/terms" className="hover:text-white transition">Terms</Link>
                    </div>
                </div>
            </div>

            {/* Scroll to top button */}
            <div className="fixed right-6 bottom-6 z-50">
                <motion.button
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    whileHover={{ y: -4 }}
                    onClick={scrollTop}
                    aria-label="Scroll to top"
                    className="w-12 h-12 rounded-full bg-indigo-600 text-white shadow-lg flex items-center justify-center"
                >
                    ↑
                </motion.button>
            </div>
        </footer>
    );
};

export default Footer