type Props = { nome: string; alt: string; sizes: string; className?: string; posicao?: string };

const conjunto = (nome: string, ext: string) => `/img/${nome}-480.${ext} 480w, /img/${nome}-900.${ext} 900w`;

/** Foto em AVIF (com WebP de reserva), duas larguras, carregada só quando se aproxima da tela. */
export function Foto({ nome, alt, sizes, className = '', posicao }: Props) {
  return (
    <picture>
      <source type="image/avif" srcSet={conjunto(nome, 'avif')} sizes={sizes} />
      <img
        src={`/img/${nome}-900.webp`}
        srcSet={conjunto(nome, 'webp')}
        sizes={sizes}
        alt={alt}
        loading="lazy"
        decoding="async"
        className={`foto h-full w-full object-cover ${className}`}
        style={posicao ? { objectPosition: posicao } : undefined}
      />
    </picture>
  );
}
