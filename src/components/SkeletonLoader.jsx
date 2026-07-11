const WIDTHS = ["40%", "70%", "55%", "80%", "30%", "65%"];

export default function SkeletonLoader() {
  return (
    <div className="skeleton-wrap">
      {WIDTHS.map((w, i) => (
        <div className="sk-line" style={{ width: w }} key={i} />
      ))}
    </div>
  );
}
