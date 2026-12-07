import {
  useLayoutEffect,
  useRef,
  type PropsWithChildren,
  type HTMLAttributes,
} from "react";
interface ModalProps extends HTMLAttributes<HTMLDialogElement> {
  id: string;
  label: string;
  onDismiss: () => void;
}
export function Modal({
  id,
  label,
  onDismiss,
  children,
  ...events
}: PropsWithChildren<ModalProps>) {
  const ref = useRef<HTMLDialogElement>(null);
  useLayoutEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    const previous = document.body.style.overflow;
    dialog.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      dialog.close();
      document.body.style.overflow = previous;
    };
  }, []);
  return (
    <dialog
      id={id}
      ref={ref}
      aria-label={label}
      {...events}
      onCancel={(e) => {
        e.preventDefault();
        onDismiss();
      }}
      onClick={(e) => {
        if (e.target !== e.currentTarget) return;
        const r = e.currentTarget.getBoundingClientRect();
        if (
          e.clientX < r.left ||
          e.clientX > r.right ||
          e.clientY < r.top ||
          e.clientY > r.bottom
        )
          onDismiss();
      }}
    >
      <button
        className="close"
        aria-label={"Fechar " + label}
        onClick={onDismiss}
      >
        ×
      </button>
      {children}
    </dialog>
  );
}
