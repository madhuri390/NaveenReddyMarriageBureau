'use client';
import { FormData, Patch } from './types';
import { TextF, SelectF } from './fields';
import { CustomSelect } from './CustomSelect';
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
            <CustomSelect value={data.familyType} options={FAMILY_TYPES} placeholder="Select" header="Family Type" searchable={false} onChange={(v) => update({ familyType: v })} />
          </div>
          <div className="ff">
            <label>Family Values</label>
            <CustomSelect value={data.familyValues} options={FAMILY_VALUES} placeholder="Select" header="Family Values" searchable={false} onChange={(v) => update({ familyValues: v })} />
          </div>
          <div className="ff">
            <label>Family Status</label>
            <CustomSelect
              value={data.familyStatus}
              options={FAMILY_STATUSES}
              placeholder="Select"
              header="Family Status"
              searchable={false}
              onChange={(v) => { update({ familyStatus: v }); onFamilyStatus(v); }}
            />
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
            <CustomSelect value={data.brothers} options={SIBLING_COUNTS} placeholder="Select" header="Brothers" searchable={false} onChange={(v) => update({ brothers: v })} />
          </div>
          <div className="ff">
            <label>Brothers Married</label>
            <CustomSelect value={data.brothersMarried} options={SIBLING_COUNTS} placeholder="Select" header="Brothers Married" searchable={false} onChange={(v) => update({ brothersMarried: v })} />
          </div>
          <div className="ff">
            <label>Sisters</label>
            <CustomSelect value={data.sisters} options={SIBLING_COUNTS} placeholder="Select" header="Sisters" searchable={false} onChange={(v) => update({ sisters: v })} />
          </div>
          <div className="ff">
            <label>Sisters Married</label>
            <CustomSelect value={data.sistersMarried} options={SIBLING_COUNTS} placeholder="Select" header="Sisters Married" searchable={false} onChange={(v) => update({ sistersMarried: v })} />
          </div>
          <TextF data={data} update={update} k="propertyValue" span label={<>Total Property Value <small style={{ color: 'var(--muted)', fontWeight: 'normal', fontStyle: 'italic' }}>(optional)</small></>} ph="e.g. 2 Crores, 50 Lakhs, Agricultural land" />
        </div>
      </div>
    </>
  );
}
