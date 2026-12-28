export default function CategorySelect({ value, onChange }) {
  return (
    <select aria-label="Категория цитаты" value={value} onChange={e => onChange(e.target.value)}>
      <option value="">Любая категория</option>
      <option value="wisdom">Мудрость</option>
      <option value="life">Жизнь</option>
      <option value="love">Любовь</option>
      <option value="humor">Юмор</option>
      <option value="success">Успех</option>
      <option value="art">Искусство</option>
    </select>
  )
}
