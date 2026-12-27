export default function Campo({ etiqueta, ...props }) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-extrabold">{etiqueta}</span>
      <input
        className="w-full rounded-2xl border-2 border-lila bg-white px-4 py-3 outline-none focus:border-primario"
        required
        {...props}
      />
    </label>
  )
}
