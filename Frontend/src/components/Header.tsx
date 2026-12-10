import EmojiBadge from "./EmojiBadge";

const Header = () => {
  return (
    <header className="flex flex-col">
      {/* NAVIGATION BAR */}
      <nav className="flex justify-between items-center p-4">
        <div className="flex justify-center items-center gap-2">
          <EmojiBadge />
          <p className="capitalize">AffectLens</p>
        </div>

        <div className="border border-gray-400 py-1.5 px-2 rounded-2xl">
          <p className="text-gray-500 font-light text-sm uppercase">
            Project Demo
          </p>
        </div>
      </nav>
      {/* TITLE */}
      <section className="flex flex-col gap-2 items-center">
        <h1 className="capitalize text-3xl font-bold">
          facial emotion recognition
        </h1>
        <p className="text-mauve-500">
          Upload a face image and see the model’s top emotion prediction.
        </p>

        <div className="flex gap-2 capitalize">
          <span>image</span>
          <span>→</span>
          <span>backend</span>
          <span>→</span>
          <span>model service</span>
          <span>→</span>
          <span>prediction</span>
        </div>
      </section>
    </header>
  );
};
export default Header;
