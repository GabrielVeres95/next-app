export default function MenuIcon({ className, fill = "#181818" }) {
  return (
    <svg
      className={className}
      viewBox="0 0 18 14"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M0 0H18V2H0V0ZM4 6H18V8H4V6ZM0 12H18V14H0V12Z"
        fill={fill}
      />
    </svg>
  );
}
