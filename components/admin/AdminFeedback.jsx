import { MdCheckCircle, MdError } from "react-icons/md";

const feedbackStyles = {
  success: {
    role: "status",
    icon: MdCheckCircle,
    container: "border-emerald-200 bg-emerald-50 text-emerald-950",
    iconColor: "text-emerald-700",
    titleColor: "text-emerald-950",
    bodyColor: "text-emerald-900",
  },
  error: {
    role: "alert",
    icon: MdError,
    container: "border-red-200 bg-red-50 text-red-950",
    iconColor: "text-red-700",
    titleColor: "text-red-950",
    bodyColor: "text-red-900",
  },
};

export default function AdminFeedback({
  id,
  variant = "error",
  title,
  children,
  className = "",
}) {
  const styles = feedbackStyles[variant] || feedbackStyles.error;
  const Icon = styles.icon;

  return (
    <div
      id={id}
      role={styles.role}
      className={`flex items-start gap-3 rounded-2xl border p-4 ${styles.container} ${className}`}
    >
      <Icon
        aria-hidden="true"
        className={`mt-0.5 size-5 shrink-0 ${styles.iconColor}`}
      />
      <div className="min-w-0">
        {title && (
          <p className={`font-semibold leading-5 ${styles.titleColor}`}>
            {title}
          </p>
        )}
        <div className={`text-sm leading-6 ${title ? "mt-1" : ""} ${styles.bodyColor}`}>
          {children}
        </div>
      </div>
    </div>
  );
}
