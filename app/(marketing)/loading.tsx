// Instant skeleton shown during route transitions between marketing pages
// (Home / Services / Chestionare / Contact). Gives immediate visual feedback
// so navigation feels responsive even while the page streams in.
export default function MarketingLoading() {
  return (
    <div className="flex min-h-[70vh] w-full flex-col items-center bg-background animate-pulse">
      <div className="container max-w-5xl mx-auto px-6 pt-24 md:pt-32 flex flex-col items-center space-y-6">
        {/* Badge */}
        <div className="h-7 w-56 rounded-full bg-muted" />
        {/* Heading */}
        <div className="h-14 w-full max-w-2xl rounded-2xl bg-muted" />
        <div className="h-14 w-3/4 max-w-xl rounded-2xl bg-muted" />
        {/* Subtitle */}
        <div className="h-5 w-full max-w-lg rounded-lg bg-muted/70 mt-2" />
        {/* Cards */}
        <div className="grid w-full grid-cols-1 gap-6 pt-10 sm:grid-cols-3">
          {[0, 1, 2].map((i) => (
            <div key={i} className="h-44 rounded-2xl bg-muted" />
          ))}
        </div>
      </div>
    </div>
  );
}
