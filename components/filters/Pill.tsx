type PillProps = {
  label: string;
  onClick?: () => void;
  active?: boolean;
};

const Pill: React.FC<PillProps> = ({ label, onClick, active }) => {
  return (
    <button
      onClick={onClick}
      className={`px-4 py-2 rounded-full border text-sm font-medium transition-colors ${
        active
          ? "bg-black text-white border-black"
          : "bg-white text-black border-gray-300 hover:bg-gray-100"
      }`}
    >
      {label}
    </button>
  );
};

export default Pill;
