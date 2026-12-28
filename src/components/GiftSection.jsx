export default function GiftSection({ isGift, giftNote, onChange }) {
  return (
    <div className="gift">
      <h3>Открытка</h3>
      <label>
        <input type="checkbox" checked={isGift}
          onChange={e => onChange({ isGift: e.target.checked })} />
        Это подарок
      </label>
      {isGift && (
        <textarea value={giftNote} placeholder="Подпись на открытке" aria-label="Подпись на открытке"
          onChange={e => onChange({ giftNote: e.target.value })} />
      )}
    </div>
  )
}
