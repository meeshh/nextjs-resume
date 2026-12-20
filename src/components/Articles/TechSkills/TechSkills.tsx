import React from 'react';
import { sortedTechSkills } from 'src/helpers/utils';
import { SkillList } from '../../SkillList/SkillList';
import { SkillGroup } from '../SkillGroup';

const TechSkills: React.FC = () => {
  return (
    <SkillGroup title="Technical">
      <SkillList
        label="Technical skills"
        items={sortedTechSkills.map((skill) => ({
          id: skill._id,
          name: skill.name,
        }))}
      />
    </SkillGroup>
  );
};

export default TechSkills;
