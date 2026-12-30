function Button({ children, setIsFormOpen, onClick, variant = "primary", className = "", type = "button", ...props }) {
  const handleClick = (e) => {
    if (onClick) onClick(e);
    if (setIsFormOpen) setIsFormOpen(true);
  };

  const variantClass = variant === "quiet" ? "btn--quiet" : variant === "secondary" ? "" : "btn--primary";

  return (
    <button
      type={type}
      onClick={handleClick}
      className={`btn ${variantClass} ${className}`.trim()}
      {...props}
    >
      {children}
    </button>
  );
}

export default Button;
