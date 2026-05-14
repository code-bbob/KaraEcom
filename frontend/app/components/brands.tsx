'use client';

const brands = [
    { src: '/images/logos/anua.png', alt: 'Anua', height: 'h-24' },
    { src: '/images/logos/boj.png', alt: 'BOJ', height: 'h-24' },
    { src: '/images/logos/isntree.png', alt: 'Isntree', height: 'h-24' },
    { src: '/images/logos/cosrx.png', alt: 'COSRX', height: 'h-24' },
    { src: '/images/logos/medicube.png', alt: 'Medicube', height: 'h-24' },
    { src: '/images/logos/roundlab.png', alt: 'Roundlab', height: 'h-24' },
    { src: '/images/logos/skin1004.png', alt: 'Skin1004', height: 'h-24' },
    { src: '/images/logos/somebymi.png', alt: 'Some By Mi', height: 'h-24' },
];

export default function Brands() {
    return (
        <div className="w-full absolute bottom-0 overflow-hidden px-8 py-8">
            <style>{`
                @keyframes carousel {
                    0% {
                        transform: translateX(0);
                    }
                    100% {
                        transform: translateX(calc(-100% ));
                    }
                }
                .carousel-track {
                    animation: carousel 100s linear infinite;
                }
                .carousel-track:hover {
                    animation-play-state: paused;
                }
            `}</style>
            <div className="flex items-center justify-center">
                <div className="carousel-track flex gap-16 w-max">
                    {/* Original set */}
                    {brands.map((brand, idx) => (
                        <img
                            key={`original-${idx}`}
                            src={brand.src}
                            alt={brand.alt}
                            className={`${brand.height} object-contain flex-shrink-0`}
                        />
                    ))}
                    {/* Duplicate set for seamless loop */}
                    {brands.map((brand, idx) => (
                        <img
                            key={`duplicate-${idx}`}
                            src={brand.src}
                            alt={brand.alt}
                            className={`${brand.height} object-contain flex-shrink-0`}
                        />
                    ))}
                </div>
            </div>
        </div>
    );
}