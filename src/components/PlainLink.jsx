// The other pages are served by WordPress, not Next.js. next/link would first request
// a Next.js data file for them, get a 404, and only then open the page.
export default function PlainLink({ children, ...props }) {
  return <a {...props}>{children}</a>;
}
