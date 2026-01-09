export default function PageHeader({ title, subtitle, breadcrumb }) {
  return (
    <div className="flex flex-col gap-4">
      {breadcrumb && (
        <div className="flex items-center gap-2 text-sm text-gray-500">
          {breadcrumb}
        </div>
      )}

      <div>
        <h1 className="text-3xl font-bold">{title}</h1>
        {subtitle && (
          <p className="text-gray-500 mt-2">{subtitle}</p>
        )}
      </div>
    </div>
  );
}
