import logo from "@/components/media/images/logo2.png";

export default function Logo() {
  return (
    <div className="relative flex-shrink-0">
      <img
        src={logo}
        alt="Company Logo"
        className="w-5 h-5 md:w-16 md:h-16 rounded-full object-cover"
      />
    </div>
  );
}
