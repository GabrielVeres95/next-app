export default function StarIcon({ className }) {
  return (
    <svg
      className={`${className} duration-250 [&_path]:transition-colors`}
      viewBox="0 0 16 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M10.5 7.16667L8.83333 7.16667L8.83333 5.5L10.5 5.5V7.16667Z"
        fill="none"
      />
      <path
        d="M8.83333 5.5L7.16667 5.5L7.16667 0.5L8.83333 0.5L8.83333 5.5Z"
        fill="none"
      />
      <path
        d="M7.16667 7.16667L5.5 7.16667L5.5 5.5L7.16667 5.5L7.16667 7.16667Z"
        fill="none"
      />
      <path
        d="M5.5 8.83333L0.5 8.83333L0.5 7.16667L5.5 7.16667L5.5 8.83333Z"
        fill="none"
      />
      <path
        d="M7.16667 10.5L5.5 10.5L5.5 8.83333H7.16667L7.16667 10.5Z"
        fill="none"
      />
      <path
        d="M8.83333 15.5L7.16667 15.5L7.16667 10.5H8.83333L8.83333 15.5Z"
        fill="none"
      />
      <path
        d="M10.5 10.5H8.83333L8.83333 8.83333L10.5 8.83333V10.5Z"
        fill="none"
      />
      <path d="M15.5 8.83333H10.5V7.16667L15.5 7.16667V8.83333Z" fill="none" />
    </svg>
  );
}
