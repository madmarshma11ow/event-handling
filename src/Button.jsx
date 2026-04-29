export function Button({ text, onPress, className }) {
  return (
    <button className={className} onClick={onPress}>
      {text}
    </button>
  );
}
