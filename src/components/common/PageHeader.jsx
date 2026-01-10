export default function PageHeader({ title, subtitle, breadcrumb }) {
  return (
    <div className="flex flex-col gap-3">
      {/* Breadcrumb */}
      {breadcrumb && (
        <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
          {breadcrumb.map((item, index) => (
            <span key={index} className="flex items-center gap-2">
              <span
                className={
                  index === breadcrumb.length - 1
                    ? "text-primary font-semibold"
                    : ""
                }
              >
                {item}
              </span>
              {index < breadcrumb.length - 1 && (
                <span className="text-gray-400">›</span>
              )}
            </span>
          ))}
        </div>
      )}

      {/* Title */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
          {title}
        </h1>

        {subtitle && (
          <p className="text-gray-500 dark:text-gray-400 mt-2 max-w-3xl">
            {subtitle}
          </p>
        )}
      </div>
    </div>
  );
}
