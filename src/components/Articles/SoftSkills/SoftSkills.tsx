import React from 'react';
import { sortedSoftSkills } from 'src/helpers/utils';
import { SkillList } from '../../SkillList/SkillList';
import Languages from '../Languages/Languages';
import { SkillGroup } from '../SkillGroup';

const SoftSkills: React.FC = () => {
  return (
    <div className="flex flex-col gap-10">
      <SkillGroup title="Soft skills">
        <SkillList
          label="Soft skills"
          items={sortedSoftSkills.map((skill) => ({
            id: skill._id,
            name: skill.name,
          }))}
        />
      </SkillGroup>
      <Languages />
    </div>
  );
};

export default SoftSkills;
