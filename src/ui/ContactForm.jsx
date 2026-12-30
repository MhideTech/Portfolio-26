import { useEffect, useRef } from "react";
import { useForm, ValidationError } from "@formspree/react";
import { LuX } from "react-icons/lu";

function ContactForm({ isFormOpen, setIsFormOpen }) {
  const [state, handleSubmit] = useForm("xovjnqdk");
  const nameRef = useRef(null);

  useEffect(() => {
    if (!isFormOpen) return;
    nameRef.current?.focus();

    const onKeyDown = (event) => {
      if (event.key === "Escape") setIsFormOpen(false);
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [isFormOpen, setIsFormOpen]);

  return (
    <div
      className="modal-backdrop"
      role="presentation"
      onClick={(event) => {
        if (event.target === event.currentTarget) setIsFormOpen(false);
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="contact-dialog-title"
        className="modal-dialog"
      >
        <div className="flex items-start justify-between gap-4 mb-6">
          <div>
            <h2
              id="contact-dialog-title"
              className="text-ink font-medium"
              style={{ fontSize: "var(--text-xl)" }}
            >
              Start a conversation
            </h2>
            <p className="text-muted text-sm mt-1">
              Tell me about the project, timeline, or role.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setIsFormOpen(false)}
            className="btn btn--quiet btn--icon"
            aria-label="Close contact form"
          >
            <LuX aria-hidden="true" size={18} />
          </button>
        </div>

        {state.succeeded ? (
          <div className="flex flex-col gap-5 py-4" role="status">
            <p className="text-ink text-base leading-relaxed">
              Your message has been sent through Formspree. I will reply to the
              email address you shared.
            </p>
            <div>
              <button
                type="button"
                onClick={() => setIsFormOpen(false)}
                className="btn btn--primary"
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            <div>
              <label
                htmlFor="name"
                className="block mb-2 text-sm font-medium text-ink-2"
              >
                Name
              </label>
              <input
                ref={nameRef}
                type="text"
                name="name"
                id="name"
                autoComplete="name"
                required
                placeholder="Your name"
                className="field-input"
              />
              <ValidationError
                prefix="Name"
                field="name"
                errors={state.errors}
                className="text-sm mt-1 block"
              />
            </div>

            <div>
              <label
                htmlFor="email"
                className="block mb-2 text-sm font-medium text-ink-2"
              >
                Email
              </label>
              <input
                type="email"
                name="email"
                id="email"
                autoComplete="email"
                required
                placeholder="you@example.com"
                className="field-input"
              />
              <ValidationError
                prefix="Email"
                field="email"
                errors={state.errors}
                className="text-sm mt-1 block"
              />
            </div>

            <div>
              <label
                htmlFor="message"
                className="block mb-2 text-sm font-medium text-ink-2"
              >
                Message
              </label>
              <textarea
                name="message"
                id="message"
                rows={4}
                required
                placeholder="Leave a message about your project…"
                className="field-input"
              ></textarea>
              <ValidationError
                prefix="Message"
                field="message"
                errors={state.errors}
                className="text-sm mt-1 block"
              />
            </div>

            <div className="flex flex-wrap items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setIsFormOpen(false)}
                className="btn btn--quiet"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={state.submitting}
                aria-busy={state.submitting}
                className="btn btn--primary"
              >
                {state.submitting ? "Sending…" : "Reach out to me"}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

export default ContactForm;
