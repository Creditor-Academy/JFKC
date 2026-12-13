import Button from './Button';
import PhoneLinks from './PhoneLinks';

const CtaBand = ({ text, action = 'Book a free consultation', section, tone = 'cream' }) => {
  const shell =
    tone === 'dark'
      ? 'bg-[#0F172A] text-white'
      : 'border border-[#FFEDD5] bg-[#FFF7ED] text-[#0A0A12]';
  return (
    <div className={`flex flex-col gap-3 rounded-2xl px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-5 ${shell}`}>
      <p className="text-[15px] font-medium leading-6">{text}</p>
      <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center">
        <Button href="#consult" trackLabel={action} trackSection={section}>
          {action} →
        </Button>
        <PhoneLinks light={tone === 'dark'} />
      </div>
    </div>
  );
};

export default CtaBand;
