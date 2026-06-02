
export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-center gap-4 px-6 text-center md:flex-row md:text-center">
        <div>
          
          <p className="mt-2 text-sm text-slate-500">
            © {new Date().getFullYear()} Cleiton Leal. Built with precision.
          </p>
        </div>

       
      </div>
    </footer>
  );
}