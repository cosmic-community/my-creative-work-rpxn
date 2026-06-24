export default function Footer() {
  return (
    <footer className="border-t border-ink/10 mt-20">
      <div className="container-page py-8 text-center text-sm text-ink/60">
        <p>© {new Date().getFullYear()} My Creative Work. All rights reserved.</p>
      </div>
    </footer>
  )
}