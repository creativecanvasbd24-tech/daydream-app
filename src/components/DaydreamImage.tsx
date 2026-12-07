import React, { useEffect, useState } from 'react';
import { Shirt } from './DaydreamIcons';

interface DaydreamImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
}

export const DaydreamImage: React.FC<DaydreamImageProps> = ({
  src,
  alt,
  className = 'w-full h-full object-cover object-top',
  fallbackLabel,
}) => {
  const [errored, setErrored] = useState(false);

  useEffect(() => {
    setErrored(false);
  }, [src]);

  const hasExplicitPosition =
    className.includes('object-top') ||
    className.includes('object-bottom') ||
    className.includes('object-center') ||
    className.includes('object-[');
  const imgClassName =
    className.includes('object-cover') && !hasExplicitPosition
      ? `${className} object-top`
      : className;

  if (errored || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#F7F4EF] via-[#EAE2D6] to-[#D8C9B9] text-[#252321]/70 p-4 text-center ${imgClassName}`}
      >
        <span className="dd-icon-orb w-11 h-11 rounded-full flex items-center justify-center mb-2 text-[#18181A]">
          <Shirt className="w-5 h-5" />
        </span>
        <span className="font-editorial text-sm font-medium tracking-[-0.015em] text-[#252321]">
          {fallbackLabel || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setErrored(true)}
      className={imgClassName}
    />
  );
};
