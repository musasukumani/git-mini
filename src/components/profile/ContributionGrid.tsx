const contributions = [4, 8, 2, 10, 6, 12, 3, 9, 14, 7, 11, 5, 13, 6, 15, 8];

function getLevel(count: number) {
  if (count >= 12) return "level-4";
  if (count >= 8) return "level-3";
  if (count >= 4) return "level-2";
  return "level-1";
}

export function ContributionGrid() {
  return (
    <div className="contribution-grid" aria-label="Contribution activity">
      {contributions.map((count, index) => (
        <span
          key={`${index}-${count}`}
          className={`contribution-cell ${getLevel(count)}`}
          aria-label={`${count} contributions on week ${index + 1}`}
          title={`${count} contributions on week ${index + 1}`}
        />
      ))}
    </div>
  );
}
