import { truncate } from '../lib/format'

interface Props {
  history: string[]
  onPick: (sql: string) => void
  title: string
}

export default function HistoryPanel({ history, onPick, title }: Props) {
  if (history.length === 0) return null

  return (
    <details className="historyBlock">
      <summary>
        {title} ({history.length})
      </summary>
      {/* history never has the same query twice, so the query itself works as a key */}
      <ul className="historyList">
        {history.map(sql => (
          <li key={sql}>
            <button type="button" className="historyItem" onClick={() => onPick(sql)}>
              {truncate(sql, 90)}
            </button>
          </li>
        ))}
      </ul>
    </details>
  )
}
