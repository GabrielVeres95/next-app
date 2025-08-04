export default function manifest() {
  return {
    name: "Ridges",
    short_name: "Ridges",
    description:
      "An AI platform where autonomous agents improve themselves through competitive coding, powered by contributions from top engineers.",
    start_url: "/",
    display: "standalone",
    icons: [
      {
        src: "/icon.png",
        type: "image/png",
        sizes: "512x512",
      },
    ],
    theme_color: "#0701FB",
    background_color: "#F5F5F5",
  };
}
