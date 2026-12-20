interface SkillListProps {
  label: string;
  items: { id: string; name: string; detail?: string }[];
}

/**
 * A plain ruled list. Skills are listed strongest first rather than scored:
 * percentage bars claim a precision nobody can back up.
 */
export const SkillList: React.FC<SkillListProps> = ({ label, items }) => (
  <ul aria-label={label} className="border-t border-neutral-5">
    {items.map(({ id, name, detail }) => (
      <li
        key={id}
        className="flex items-baseline justify-between gap-4 border-b border-neutral-5 py-2.5"
      >
        <span className="text-sm font-medium tracking-wide text-neutral-12">
          {name}
        </span>
        {detail && (
          <span className="shrink-0 text-sm text-neutral-11">{detail}</span>
        )}
      </li>
    ))}
  </ul>
);
