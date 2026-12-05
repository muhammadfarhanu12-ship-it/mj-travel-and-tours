interface BrandLogoProps {
  variant?: 'dark' | 'light';
  size?: 'md' | 'lg';
}

export const MAIN_LOGO_URL = '/assets/aistudio/MJ_Travel___Tours_Globe_Logo_trimmed.png';

export function BrandLogo({ size = 'md' }: BrandLogoProps) {
  const imgDimensions =
    size === 'lg'
      ? 'w-[116px] sm:w-[124px] lg:w-[128px] h-auto'
      : 'h-12 sm:h-14 w-auto';

  return (
    <img
      src={MAIN_LOGO_URL}
      alt="MJ Travel & Tours"
      width={1076}
      height={935}
      decoding="async"
      className={`${imgDimensions} block object-contain shrink-0 select-none`}
    />
  );
}
