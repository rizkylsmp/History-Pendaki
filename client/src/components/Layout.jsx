import Navbar from "./Navbar";

// eslint-disable-next-line react/prop-types
const Layout = ({ children }) => {
  return (
    <div className="min-h-screen flex flex-col bg-4">
      <Navbar />
      <main className="flex-1">{children}</main>
      <footer className="bg-7 text-2/60 text-center py-6 text-sm">
        <p>&copy; 2026 History Pendaki. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default Layout;
