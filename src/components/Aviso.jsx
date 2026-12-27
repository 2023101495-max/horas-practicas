export default function Aviso({ children }) {
  return (
    <p role="alert" className="rounded-2xl bg-rosa-suave p-4 text-sm font-bold">
      {children}
    </p>
  )
}
