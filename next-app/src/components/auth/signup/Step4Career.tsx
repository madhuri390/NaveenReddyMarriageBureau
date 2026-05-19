'use client';
import { FormData, Patch } from './types';
import { TextF, SelectF, TextAreaF } from './fields';
import { CustomSelect } from './CustomSelect';
import {
  SCHOOL_BOARDS, QUALIFICATIONS, PG_LEVELS, ENG_LEVELS, EMPLOYED_IN,
  COUNTRIES, getStateList, CITY_EX, DIETS, HABIT, formatIncomeDisplay,
} from './options';

export function Step4Career({ data, update }: { data: FormData; update: (p: Patch) => void }) {
  const schoolLbl =
    data.board && data.board !== 'Other' && data.board !== 'State Board'
      ? `${data.board} School Name`
      : data.board === 'State Board'
        ? 'State Board School Name'
        : 'School Name';
  const isPG = PG_LEVELS.includes(data.education);
  const isEng = ENG_LEVELS.includes(data.education);
  const wStates = getStateList(data.workCountry);
  const wCityPh = 'e.g. ' + (CITY_EX[data.workCountry] || 'Your work city');

  return (
    <>
      <div className="form-sec">
        <div className="form-sec-title"><span>🎓</span> Education</div>
        <div className="g2">
          <SelectF data={data} update={update} k="board" label="Schooling Board *" opts={SCHOOL_BOARDS} placeholderOpt="Select Board" />
          <TextF data={data} update={update} k="school" label={schoolLbl} ph="e.g. Delhi Public School" />
          <TextF data={data} update={update} k="inter" label="Intermediate / 12th College" ph="e.g. Sri Chaitanya Junior College" />
          <SelectF data={data} update={update} k="education" label="Highest Qualification *" opts={QUALIFICATIONS} />
          {isEng && <TextF data={data} update={update} k="engCollege" label="Degree / Engineering College" ph="e.g. Osmania University, IIT" />}
          {isPG && <TextF data={data} update={update} k="pgCollege" label="PG / Higher Education College" ph="e.g. UTD Dallas, IIT Bombay" />}
        </div>
      </div>

      <div className="form-sec">
        <div className="form-sec-title"><span>💼</span> Career</div>
        <div className="g2">
          <SelectF data={data} update={update} k="employedIn" label="Employed In *" opts={EMPLOYED_IN} />
          <TextF data={data} update={update} k="occupation" label="Occupation *" ph="e.g. Software Engineer, Director" />
          <TextF data={data} update={update} k="company" label="Company / Organisation" ph="e.g. TCS, HCL, Govt of TS" />
          <div className="ff" style={{ gridColumn: '1 / -1' }}>
            <label>Work Country</label>
            <CustomSelect
              value={data.workCountry}
              options={COUNTRIES}
              placeholder="Select Country"
              header="Work Country"
              onChange={(v) => update({ workCountry: v, workState: v === 'India' ? 'Telangana' : '', workCity: '' })}
            />
          </div>
          {wStates.length > 0 && (
            <div className="ff">
              <label>Work State / Province</label>
              <CustomSelect
                value={data.workState}
                options={wStates}
                placeholder="Select State"
                header="Work State"
                onChange={(v) => update({ workState: v, workCity: '' })}
              />
            </div>
          )}
          <TextF data={data} update={update} k="workCity" label="Work City" ph={wCityPh} />
          <div className="ff">
            <label>Annual Income * <small style={{ fontWeight: 'normal', color: 'var(--muted)', fontStyle: 'italic' }}>(₹)</small></label>
            <input type="number" min={0} value={data.income} placeholder="e.g. 600000" onChange={(e) => update({ income: e.target.value })} />
            <div className="income-display">{data.income ? formatIncomeDisplay(data.income) : ''}</div>
          </div>
          {data.education && <TextF data={data} update={update} k="visa" label="Visa Status" ph="e.g. H1B, PR, Citizen" />}
        </div>
      </div>

      <div className="form-sec">
        <div className="form-sec-title"><span>🌿</span> Lifestyle &amp; About</div>
        <div className="g3">
          <SelectF data={data} update={update} k="diet" label="Diet *" opts={DIETS} />
          <div className="ff">
            <label>Smoking</label>
            <CustomSelect value={data.smoke} options={HABIT} placeholder="Select" header="Smoking" searchable={false} onChange={(v) => update({ smoke: v })} />
          </div>
          <div className="ff">
            <label>Drinking</label>
            <CustomSelect value={data.drink} options={HABIT} placeholder="Select" header="Drinking" searchable={false} onChange={(v) => update({ drink: v })} />
          </div>
        </div>
        <div className="g1">
          <TextAreaF data={data} update={update} k="about" label="About Yourself" ph="Describe yourself, your interests, hobbies, values and what you seek in a life partner…" />
        </div>
      </div>
    </>
  );
}
