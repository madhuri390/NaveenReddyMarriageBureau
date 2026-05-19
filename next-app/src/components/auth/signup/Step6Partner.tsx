'use client';
import { FormData, Patch } from './types';
import { TextF, SelectF, TextAreaF } from './fields';
import { CustomSelect } from './CustomSelect';
import { PREF_HEIGHTS, PREF_EDU, PREF_INCOME, PREF_NRI } from './options';

export function Step6Partner({ data, update }: { data: FormData; update: (p: Patch) => void }) {
  return (
    <div className="form-sec">
      <div className="form-sec-title"><span>💑</span> Partner Preferences</div>
      <div className="g2">
        <div className="ff">
          <label>Preferred Age From <small style={{ color: 'var(--muted)', fontWeight: 'normal', fontStyle: 'italic' }}>(min 18 for bride, 21 for groom)</small></label>
          <input type="number" min={18} max={70} value={data.ppAgeFrom} placeholder="e.g. 22" onChange={(e) => update({ ppAgeFrom: e.target.value })} />
        </div>
        <div className="ff">
          <label>Preferred Age To</label>
          <input type="number" min={18} max={80} value={data.ppAgeTo} placeholder="e.g. 30" onChange={(e) => update({ ppAgeTo: e.target.value })} />
        </div>
        <SelectF data={data} update={update} k="ppHeight" label="Min Height" opts={PREF_HEIGHTS} placeholderOpt="Any" />
        <SelectF data={data} update={update} k="ppEdu" label="Expected Education" opts={PREF_EDU} placeholderOpt="Any" />
        <TextF data={data} update={update} k="ppOcc" label="Expected Profession" ph="e.g. Doctor, Engineer, Any" />
        <SelectF data={data} update={update} k="ppInc" label="Expected Income" opts={PREF_INCOME} placeholderOpt="Any" />
        <TextF data={data} update={update} k="ppLoc" label="Preferred Location" ph="e.g. Hyderabad, London, Any" />
        <div className="ff">
          <label>NRI Acceptable?</label>
          <CustomSelect value={data.ppNri} options={PREF_NRI} placeholder="Select" header="NRI Acceptable?" searchable={false} onChange={(v) => update({ ppNri: v })} />
        </div>
      </div>
      <div className="g1">
        <TextAreaF data={data} update={update} k="ppNote" label="Other Expectations" rows={3} ph="Any specific expectations about partner or family…" />
      </div>
    </div>
  );
}
