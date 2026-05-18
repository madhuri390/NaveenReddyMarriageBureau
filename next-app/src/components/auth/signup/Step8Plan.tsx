'use client';
import { FormData, Patch } from './types';
import { TIERS } from './options';

export function Step8Plan({
  data, update, onReview,
}: {
  data: FormData;
  update: (p: Patch) => void;
  onReview: () => void;
}) {
  return (
    <>
      <div className="form-sec">
        <div className="form-sec-title"><span>👑</span> Select Membership Tier</div>
        <div className="tier-row">
          {TIERS.map((t) => (
            <div
              key={t.id}
              className={`tc-tier${data.tier === t.id ? ' sel' : ''}`}
              onClick={() => update({ tier: t.id })}
            >
              <div className="tc-tier-icon">{t.icon}</div>
              <div className="tc-tier-name">{t.name}</div>
              <div className="tc-tier-price">{t.price}</div>
              <div className="tc-tier-note">{t.note}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="form-sec">
        <div className="form-sec-title"><span>📜</span> Terms &amp; Conditions</div>
        <div className="tc-scroll">
          <h4>Terms &amp; Conditions — Naveen Reddy Marriage Bureau</h4>
          <p><strong>1. Eligibility:</strong> Membership is exclusively for Reddy community members of Hindu religion. Misrepresentation results in immediate termination without refund.</p>
          <p><strong>2. Membership Fees (Non-Refundable):</strong> VIP – ₹15,000/yr · Elite – ₹1,00,000/yr · VVIP – ₹30,000/yr.</p>
          <p><strong>3. Mandatory Post-Engagement Fee:</strong> Upon engagement facilitated by NRMB, each individual must pay within 7 days: VIP – ₹1,50,000 · Elite – ₹3,00,000 · VVIP – ₹10,00,000. Non-payment may result in legal action.</p>
          <p><strong>4. Privacy &amp; Contact Policy:</strong> Contact details will NOT be shared unless both parties express interest AND the bureau administrator approves.</p>
          <p><strong>5. Profile Viewing Restriction (3-Account Rule):</strong> A member&apos;s profile may be viewed by a maximum of 3 unique accounts at any time.</p>
          <p><strong>6. Profile Hold:</strong> Mutual interest places both profiles on exclusive hold, removed from all other searches.</p>
          <p><strong>7. Match Finalisation:</strong> Finalised profiles are permanently removed from the active pool.</p>
          <p><strong>8. Code of Conduct:</strong> Dignity, honesty and respect are mandatory. Misuse leads to termination and possible legal action.</p>
          <p><strong>9. Governing Law:</strong> Telangana, India. Disputes subject to Hyderabad jurisdiction.</p>
        </div>
        <div className="chk-row">
          <input type="checkbox" id="tcAgree" checked={data.tcAgree} onChange={(e) => update({ tcAgree: e.target.checked })} />
          <label htmlFor="tcAgree">I agree to all Terms &amp; Conditions. I confirm I belong to the <strong>Reddy community, Hindu religion</strong>. I understand the post-engagement payment and 3-account viewing restriction.</label>
        </div>
        <div className="chk-row" style={{ paddingTop: 0 }}>
          <button className="btn-step next" style={{ width: '100%', textAlign: 'center', justifyContent: 'center' }} onClick={onReview}>
            Review My Details →
          </button>
        </div>
      </div>
    </>
  );
}
