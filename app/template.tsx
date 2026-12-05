/**
 * Page transition wrapper. App Router re-mounts templates on navigation,
 * so any future route (e.g. a full products page) fades in smoothly.
 */
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="page-transition">{children}</div>;
}
