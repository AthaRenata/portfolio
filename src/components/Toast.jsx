export function Toast({ message, visible }) {
  return (
    <div id="toast" role="status" aria-live="polite" className={visible ? 'on' : ''}>
      {message}
    </div>
  );
}
