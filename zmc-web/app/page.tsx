import BackgroundCarousel from "./components/carousel/Background";
import Introduction from "./components/Introduction/Introduction";

export default function page() {
  return (
    <main className="w-full h-100 ">
      <BackgroundCarousel />
      <Introduction />
    </main>
  );
}
