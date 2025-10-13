import styles from '../styles/Filter.module.css';


export default function CategoryFilter({ categories, value, onChange }) {
return (
<div className={styles.filterWrap}>
<select value={value} onChange={e => onChange(e.target.value)}>
<option value="">すべて</option>
{categories.map(c => (
<option key={c.id} value={c.id}>{c.name}</option>
))}
</select>
</div>
);
}
