'use client';
import { FormData, Patch } from './types';
import { TextF, SelectF } from './fields';
import {
  FAMILY_TYPES, FAMILY_VALUES, FAMILY_STATUSES, FATHER_STATUSES,
  MOTHER_STATUSES, SIBLING_COUNTS,
} from './options';

export function Step5Family({
  data, update, onFamilyStatus,
}: {
  data: FormData;
  update: (p: Patch) => void;
  onFamilyStatus: (status: string) => void;
}) {
  const showFatherOcc = ['Employed', 'Business', 'Farmer'].includes(data.fatherStatus);
  const showMotherOcc = ['Employed', 'Business'].includes(data.motherStatus);

  return (
    <>
      <div className="form-sec">
        <div className="form-sec-title"><span>🏠</span> Family Background</div>
        <div className="g2">
          <div className="ff">
            <label>Family Type</label>
            <select value={data.familyType} onChange={(e) => update({ familyType: e.target.value })}>
              {FAMILY_TYPES.map((t) => <option key={t}>{t}</option>)}
            </select>
          </div>
          <div className="ff">
            <label>Family Values</label>
            <select value={data.familyValues} onChange={(e) => update({ familyValues: e.target.value })}>
              {FAMILY_VALUES.map((t) => <option key={t}>{t}</option>)}
            </select>
          </div>
          <div className="ff">
            <label>Family Status</label>
            <select
              value={data.familyStatus}
              onChange={(e) => { update({ familyStatus: e.target.value }); onFamilyStatus(e.target.value); }}
            >
              <option value="">Select</option>
              {FAMILY_STATUSES.map((t) => <option key={t}>{t}</option>)}
            </select>
          </div>
        </div>
      </div>

      <div className="form-sec">
        <div className="form-sec-title"><span>👨‍👩‍👧</span> Parents</div>
        <div className="g2">
          <TextF data={data} update={update} k="fatherName" label="Father's Name" ph="Father's full name" />
          <SelectF data={data} update={update} k="fatherStatus" label="Father's Status" opts={FATHER_STATUSES} />
          {showFatherOcc && <TextF data={data} update={update} k="fatherOcc" label="Father's Occupation" ph="e.g. Govt Officer, Business" />}
          <TextF data={data} update={update} k="motherName" label="Mother's Name" ph="Mother's full name" />
          <SelectF data={data} update={update} k="motherStatus" label="Mother's Status" opts={MOTHER_STATUSES} />
          {showMotherOcc && <TextF data={data} update={update} k="motherOcc" label="Mother's Occupation" ph="e.g. Teacher, Doctor" />}
          <TextF data={data} update={update} k="parentMob1" label="Parent Mobile 1" type="tel" ph="+91 98765 43210" />
          <TextF data={data} update={update} k="parentMob2" label={<>Parent Mobile 2 <small style={{ color: 'var(--muted)', fontStyle: 'italic' }}>(optional)</small></>} type="tel" ph="+91 98765 43210" />
        </div>
      </div>

      <div className="form-sec">
        <div className="form-sec-title"><span>👫</span> Siblings &amp; Property</div>
        <div className="g2">
          <div className="ff">
            <label>Brothers</label>
            <select value={data.brothers} onChange={(e) => update({ brothers: e.target.value })}>
              {SIBLING_COUNTS.map((n) => <option key={n}>{n}</option>)}
            </select>
          </div>
          <div className="ff">
            <label>Brothers Married</label>
            <select value={data.brothersMarried} onChange={(e) => update({ brothersMarried: e.target.value })}>
              {SIBLING_COUNTS.map((n) => <option key={n}>{n}</option>)}
            </select>
          </div>
          <div className="ff">
            <label>Sisters</label>
            <select value={data.sisters} onChange={(e) => update({ sisters: e.target.value })}>
              {SIBLING_COUNTS.map((n) => <option key={n}>{n}</option>)}
            </select>
          </div>
          <div className="ff">
            <label>Sisters Married</label>
            <select value={data.sistersMarried} onChange={(e) => update({ sistersMarried: e.target.value })}>
              {SIBLING_COUNTS.map((n) => <option key={n}>{n}</option>)}
            </select>
          </div>
          <TextF data={data} update={update} k="propertyValue" span label={<>Total Property Value <small style={{ color: 'var(--muted)', fontWeight: 'normal', fontStyle: 'italic' }}>(optional)</small></>} ph="e.g. 2 Crores, 50 Lakhs, Agricultural land" />
        </div>
      </div>
    </>
  );
}
