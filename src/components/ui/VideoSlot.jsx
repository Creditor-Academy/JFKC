import Button from './Button';
import videoThumbImg from '../../assets/solutions/training delivery/td.webp';

const VideoSlot = ({ title, note, section, heading = 'See it in action', eyebrow = 'Watch · Sample' }) => (
  <section className="bg-white py-14 sm:py-16">
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <p className="text-xs font-bold tracking-[0.18em] text-[#F97316] uppercase">{eyebrow}</p>
      <h2 className="mt-2 text-[1.7rem] leading-tight font-semibold tracking-[-0.02em] text-[#0A0A12] sm:text-[2.125rem] sm:leading-[2.625rem]">
        {heading}
      </h2>
      <figure className="mt-6 overflow-hidden rounded-3xl bg-[#0F172A]">
        <div className="relative">
          <img
            src={videoThumbImg}
            alt={title}
            className="aspect-video w-full object-cover opacity-85"
            width={1280}
            height={720}
            loading="lazy"
            decoding="async"
          />
          <div className="absolute top-4 left-4 rounded-full bg-black/50 px-3 py-1 text-[11px] font-bold tracking-wide text-white uppercase">
            Video placeholder · 16:9
          </div>
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-5 text-white">
            <p className="text-base font-semibold sm:text-lg">{title}</p>
            <p className="mt-1 max-w-3xl text-sm leading-6 text-white/80">{note}</p>
          </div>
        </div>
      </figure>
      <div className="mt-4">
        <Button href="#consult" variant="primary" trackLabel="Talk to our Team" trackSection={section} trackEvent="talk_to_team_click">
          Talk to our Team →
        </Button>
        <p className="mt-2 text-sm text-[#475569]">Liked the sample? Get one for your own use case. Sample video is still being produced.</p>
      </div>
    </div>
  </section>
);

export default VideoSlot;
