export default function DeliveryOptions({ delivery, onChange }) {
  return (
    <div className="delivery">
      <h3>Получение</h3>
      <div className="methods">
        <label>
          <input type="radio" name="delivery" checked={delivery.method === 'pickup'}
            onChange={() => onChange({ method: 'pickup' })} />
          Самовывоз
        </label>
        <label>
          <input type="radio" name="delivery" checked={delivery.method === 'courier'}
            onChange={() => onChange({ method: 'courier' })} />
          Курьер
        </label>
      </div>
      {delivery.method === 'pickup' ? (
        <select value={delivery.point} aria-label="Пункт выдачи"
          onChange={e => onChange({ point: e.target.value })}>
          <option>Ленина, 10</option>
          <option>Малышева, 24</option>
          <option>Мира, 19</option>
        </select>
      ) : (
        <>
          <input type="text" aria-label="Адрес доставки" placeholder="Адрес доставки"
            value={delivery.address} onChange={e => onChange({ address: e.target.value })} />
          <label>
            <input type="checkbox" checked={delivery.giftWrap}
              onChange={e => onChange({ giftWrap: e.target.checked })} />
            Подарочная упаковка (+100 ₽)
          </label>
        </>
      )}
    </div>
  )
}
