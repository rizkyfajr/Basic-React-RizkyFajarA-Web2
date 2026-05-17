export default function AnimatedAvatar({ variant = 'primary' }) {
  return (
    <div className={`avatar-avatar avatar-${variant}`} aria-hidden="true">
      <div className="avatar-orbit avatar-orbit-a" />
      <div className="avatar-orbit avatar-orbit-b" />
      <div className="avatar-core">
        <span className="avatar-letter">R</span>
      </div>
    </div>
  );
}
