import styles from './StoriesPreview.module.css';

const STORIES = [
  {
    names: 'Priya & Rahul Reddy',
    year: 'December 2023 · Hyderabad',
    text: '"NRMB\'s personal attention made all the difference. Within weeks we found the most perfect match."',
  },
  {
    names: 'Ananya & Kiran Reddy',
    year: 'March 2024 · Bangalore',
    text: '"The verification process gave us complete confidence. Forever grateful for this blessing."',
  },
  {
    names: 'Deepa & Vivek Reddy',
    year: 'August 2023 · London',
    text: '"Elite membership exceeded every expectation. As NRI members this was truly a premium experience."',
  },
];

export function StoriesPreview() {
  return (
    <section className={styles.section}>
      <div className="sec-hd">
        <div className="orn-divider"><span>✦ &nbsp; &nbsp; ✦</span></div>
        <div className="sec-tag">Happy Stories</div>
        <h2 className="sec-title">Thousands of Blessed Unions</h2>
        <div className="sec-sub">Real couples, real happiness — facilitated by Naveen Reddy Marriage Bureau</div>
      </div>
      <div className={styles.grid}>
        {STORIES.map((s) => (
          <div key={s.names} className={styles.card}>
            <div className={styles.names}>{s.names}</div>
            <div className={styles.year}>Married · {s.year}</div>
            <div className={styles.text}>{s.text}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
