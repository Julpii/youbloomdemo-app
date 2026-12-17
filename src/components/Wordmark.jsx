// Text wordmark (the brand logo image is not reused, so there are no asset-rights questions).
export default function Wordmark({ className = '' }) {
  return (
    <span className={`display text-2xl lowercase [font-stretch:88%] [overflow-wrap:anywhere] ${className}`}>youbloom</span>
  )
}
