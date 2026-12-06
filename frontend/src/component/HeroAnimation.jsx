import { useEffect, useRef, useState } from 'react';

const HeroAnimation = () => {
    const canvasRef = useRef(null);
    const [firstFrameReady, setFirstFrameReady] = useState(false);
    const totalFrames = 176;
    const imagesRef = useRef([]);
    const staticOnlyRef = useRef(false);

    // Draw one image covering the canvas (same math as before).
    const drawImageCover = (img) => {
        const canvas = canvasRef.current;
        if (!canvas || !img || !img.naturalWidth) return;
        const ctx = canvas.getContext('2d');
        const width = canvas.width;
        const height = canvas.height;

        const canvasRatio = width / height;
        const imgRatio = img.width / img.height;
        let drawWidth, drawHeight, offsetX, offsetY;

        if (canvasRatio > imgRatio) {
            drawWidth = width;
            drawHeight = width / imgRatio;
            offsetX = 0;
            offsetY = (height - drawHeight) / 2;
        } else {
            drawWidth = height * imgRatio;
            drawHeight = height;
            offsetX = (width - drawWidth) / 2;
            offsetY = 0;
        }

        ctx.clearRect(0, 0, width, height);
        ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
    };

    // Load frames. The animation starts as soon as frame 1 is ready — the
    // remaining 175 frames keep loading in the background instead of
    // blocking the first paint on all of them.
    useEffect(() => {
        const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        const connection = navigator.connection || {};
        const saveData =
            connection.saveData === true ||
            connection.effectiveType === '2g' ||
            connection.effectiveType === 'slow-2g';
        // Reduced motion / data-saver: show a single static frame, no loop.
        staticOnlyRef.current = prefersReducedMotion || saveData;

        const frameCount = staticOnlyRef.current ? 1 : totalFrames;
        const images = [];
        for (let i = 1; i <= frameCount; i++) {
            const img = new Image();
            // Pad with zeros: 1 -> 001, 10 -> 010, 100 -> 100
            const frameNumber = i.toString().padStart(3, '0');
            img.src = `/images/final/ezgif-frame-${frameNumber}.jpg`;
            if (i === 1) {
                img.onload = () => setFirstFrameReady(true);
            }
            images.push(img);
        }
        imagesRef.current = images;
    }, []);

    useEffect(() => {
        if (!firstFrameReady) return;

        const canvas = canvasRef.current;
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;

        // Static mode: draw the first frame once, no animation loop.
        if (staticOnlyRef.current) {
            drawImageCover(imagesRef.current[0]);
            return undefined;
        }

        let frameIndex = 0;
        let animationFrameId;
        let lastTick = 0;
        // 30fps on desktop, 24fps on small screens. The original code ran
        // at 60fps (every requestAnimationFrame), which doubled the draw
        // work for no visible gain on a frame-sequence animation.
        const frameInterval = window.innerWidth < 768 ? 1000 / 24 : 1000 / 30;

        const render = (timestamp) => {
            if (timestamp - lastTick < frameInterval) {
                animationFrameId = requestAnimationFrame(render);
                return;
            }
            lastTick = timestamp;
            // Skip frames that have not finished loading yet instead of
            // drawing a broken/blank image.
            const img = imagesRef.current[frameIndex];
            if (img && img.complete && img.naturalWidth > 0) drawImageCover(img);
            frameIndex = (frameIndex + 1) % imagesRef.current.length;
            animationFrameId = requestAnimationFrame(render);
        };

        animationFrameId = requestAnimationFrame(render);

        return () => cancelAnimationFrame(animationFrameId);
    }, [firstFrameReady]);

    // Handle Resize
    useEffect(() => {
        const handleResize = () => {
            if (canvasRef.current) {
                canvasRef.current.width = window.innerWidth;
                canvasRef.current.height = window.innerHeight;
                // Keep the static frame visible after a resize.
                if (staticOnlyRef.current && imagesRef.current[0]?.complete) {
                    drawImageCover(imagesRef.current[0]);
                }
            }
        };

        window.addEventListener('resize', handleResize);
        handleResize(); // Initial size

        return () => window.removeEventListener('resize', handleResize);
    }, []);

    return (
        <canvas
            ref={canvasRef}
            style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                zIndex: 0 // Behind content
            }}
        />
    );
};

export default HeroAnimation;
