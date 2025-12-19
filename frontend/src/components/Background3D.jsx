import React from 'react';

const Background3D = () => {
    return (
        <div className="fixed inset-0 z-[-1] overflow-hidden pointer-events-none bg-slate-50">
            {/* 3D Image Background */}
            <div
                className="absolute inset-0 w-full h-full bg-cover bg-center bg-no-repeat"
                style={{
                    backgroundImage: `url('${new URL('../assets/botanical_bg.png', import.meta.url).href}')`
                }}
            ></div>

            {/* Overlay removed for maximum clarity and premium contrast */}

            {/* Very subtle vignette for focus */}
            <div className="absolute inset-0 bg-radial-gradient from-transparent to-slate-900/10 active:none pointer-events-none"></div>
        </div>
    );
};

export default Background3D;
