/** Re-mounts on every navigation: a short, calm page entrance. */
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="dm-route">{children}</div>;
}
