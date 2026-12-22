import { useState } from 'react';
import { Tutor } from '../types/tutor';

interface AvatarProps {
  tutor: Pick<Tutor, 'name' | 'initials' | 'photoUrl' | 'avatarTone'>;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
}

const SIZE_MAP = {
  sm: 'w-11 h-11 text-sm rounded-xl',
  md: 'w-16 h-16 text-lg rounded-2xl',
  lg: 'w-20 h-20 text-xl rounded-2xl',
  xl: 'w-28 h-28 sm:w-32 sm:h-32 text-3xl rounded-3xl',
};

export function Avatar({ tutor, size = 'md', className = '' }: AvatarProps) {
  const [imgFailed, setImgFailed] = useState(false);

  if (tutor.photoUrl && !imgFailed) {
    return (
      <img
        src={tutor.photoUrl}
        alt={tutor.name}
        referrerPolicy="no-referrer"
        onError={() => setImgFailed(true)}
        className={`${SIZE_MAP[size]} object-cover object-top shrink-0 bg-[#F1EAFF] ${className}`}
      />
    );
  }

  return (
    <div
      aria-label={tutor.name}
      className={`${SIZE_MAP[size]} bg-gradient-to-br ${tutor.avatarTone} flex items-center justify-center font-semibold tracking-tight shrink-0 select-none ${className}`}
    >
      {tutor.initials}
    </div>
  );
}
