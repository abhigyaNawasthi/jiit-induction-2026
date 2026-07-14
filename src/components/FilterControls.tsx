import type { Campus, StudentGroup } from '../data/scheduleData';
import { GROUP_SECTIONS } from '../data/scheduleData';
import { SegmentedControl } from './SegmentedControl';

interface FilterControlsProps {
  campus: Campus;
  group: StudentGroup;
  onCampusChange: (campus: Campus) => void;
  onGroupChange: (group: StudentGroup) => void;
}

export function FilterControls({
  campus,
  group,
  onCampusChange,
  onGroupChange,
}: FilterControlsProps) {
  return (
    <section className="filter-controls" aria-label="Schedule filters">
      <div className="filter-row">
        <div className="filter-group">
          <span className="filter-label">Campus</span>
          <SegmentedControl<Campus>
            ariaLabel="Select campus"
            value={campus}
            onChange={onCampusChange}
            options={[
              { value: 'Sector 62', label: 'Sector 62' },
              { value: 'Sector 128', label: 'Sector 128' },
            ]}
          />
        </div>

        <div className="filter-group">
          <span className="filter-label">Student Group</span>
          <SegmentedControl<StudentGroup>
            ariaLabel="Select student group"
            value={group}
            onChange={onGroupChange}
            options={[
              { value: 1, label: 'Group 1' },
              { value: 2, label: 'Group 2' },
            ]}
          />
        </div>
      </div>

      <p className="filter-sections-hint">
        <span className="meta-label">Group {group} sections: </span>
        {GROUP_SECTIONS[group]}
      </p>
    </section>
  );
}
