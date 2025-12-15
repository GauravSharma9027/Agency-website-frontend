import { useState, useEffect, useRef } from "react";
export default function useTyping(words = [], speed = 90, pause = 1200) {
    const [text, setText] = useState("");
    const [index, setIndex] = useState(0);
    const [isDeleting, setIsDeleting] = useState(false);

    const mainTimer = useRef(null);
    const pauseTimer = useRef(null);

    useEffect(() => {
        if (!words || words.length === 0) return;

        const word = words[index % words.length];

        if (!isDeleting) {
            mainTimer.current = setTimeout(() => {
                setText(prev => {
                    const next = word.slice(0, prev.length + 1);

                    if (next.length === word.length) {
                        pauseTimer.current = setTimeout(() => setIsDeleting(true), pause);
                    }

                    return next;
                });
            }, speed);
        } else {
            mainTimer.current = setTimeout(() => {
                setText(prev => {
                    const next = word.slice(0, Math.max(prev.length - 1, 0));
                    if (next.length === 0) {
                        setIsDeleting(false);
                        setIndex(i => (i + 1) % words.length);
                    }
                    return next;
                });
            }, Math.max(speed / 2, 20));
        }

        return () => {
            if (mainTimer.current) {
                clearTimeout(mainTimer.current);
                mainTimer.current = null;
            }
            if (pauseTimer.current) {
                clearTimeout(pauseTimer.current);
                pauseTimer.current = null;
            }
        };
    }, [words, index, isDeleting, speed, pause]);

    return text;
}
