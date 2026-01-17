export default function TabButton({ children, isselected, ...props }) {
  return (
    <li>
      <button className={isselected ? 'active' : ''} {...props}>
        {children}
      </button>
    </li>
  );
}
