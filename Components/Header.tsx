export default function Header() {
  return (
    <header className="w-full bg-black text-white p-4">
      <div className="max-w-5xl mx-auto flex items-center justify-between">
        <h1 className="text-lg font-bold">Galería Next</h1>
        <nav className="space-x-4">
          <a href="/" className="text-sm">Home</a>
          <a href="/dashboard" className="text-sm">Dashboard</a>
        </nav>
      </div>
    </header>
  );
}
