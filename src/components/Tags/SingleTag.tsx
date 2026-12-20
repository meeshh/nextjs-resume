type TagProps = {
  tag: string;
};

const SingleTag: React.FC<TagProps> = ({ tag }) => {
  return (
    <li className="rounded-sm border border-neutral-6 px-2 py-0.5 text-xs font-medium text-neutral-11">
      {tag}
    </li>
  );
};

export default SingleTag;
