// A template re-mounts on every route change, so the page fade (CSS .page animation) replays each time.
export default function Template({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
