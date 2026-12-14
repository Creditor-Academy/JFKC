const ConfirmNote = ({ children }) => {
  if (!children) return null;
  return (
    <span className="mx-1 inline-flex items-center rounded-full bg-[#FFEDD5] px-2 py-0.5 align-middle text-xs font-semibold text-[#C2410C]">
      {children}
    </span>
  );
};

export default ConfirmNote;
