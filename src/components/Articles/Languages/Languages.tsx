import React from 'react';
import { sortedLanguages } from 'src/helpers/utils';
import { SkillList } from '../../SkillList/SkillList';
import { SkillGroup } from '../SkillGroup';

/** The 1–5 `level` in the content, in words. */
const LEVELS = ['Beginner', 'Basic', 'Intermediate', 'Fluent', 'Native'];

const levelName = (level: number) =>
  LEVELS[Math.min(Math.max(Math.round(level), 1), LEVELS.length) - 1];

const Languages: React.FC = () => {
  return (
    <SkillGroup title="Languages">
      <SkillList
        label="Languages"
        items={sortedLanguages.map((language) => ({
          id: language._id,
          name: language.language,
          detail: levelName(language.level),
        }))}
      />
    </SkillGroup>
  );
};

export default Languages;
