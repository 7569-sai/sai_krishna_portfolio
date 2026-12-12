import { motion } from 'framer-motion';

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  highlight?: string;
  description?: string;
  align?: 'left' | 'center';
}

export function SectionHeading({
  eyebrow,
  title,
  highlight,
  description,
  align = 'center',
}: SectionHeadingProps) {
  const isCentered = align === 'center';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className={`mb-12 md:mb-16 ${
        isCentered ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl text-left'
      }`}
    >
      <div
        className={`mb-3 inline-flex items-center gap-2 rounded-full border border-blue-500/25 bg-blue-500/10 px-3.5 py-1 text-xs font-medium tracking-wider text-blue-300 uppercase ${
          isCentered ? 'justify-center' : ''
        }`}
      >
        <span className="h-1.5 w-1.5 rounded-full bg-blue-400" />
        {eyebrow}
      </div>

      <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-[2.65rem]">
        {title}{' '}
        {highlight ? <span className="gradient-text">{highlight}</span> : null}
      </h2>

      {description ? (
        <p className="mt-4 text-base leading-relaxed text-slate-400 sm:text-lg">
          {description}
        </p>
      ) : null}
    </motion.div>
  );
}
