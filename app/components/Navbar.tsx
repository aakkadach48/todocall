import Link from "next/link";

const Navbar = () => {
  return (
    <nav className="bg-blue-950 shadow-md">
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">
        <div className="flex space-x-6">
          <Link
            href="/"
            className="text-white text-3xl hover:text-blue-200 font-medium transition-colors"
          >
            Todo
          </Link>
        </div>
      </div>
    </nav>
  );
};
export default Navbar;
