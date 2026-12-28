import { memo, useCallback, useMemo, useState } from 'react'
import type { Field } from '../types'
import { Link } from 'react-router-dom'

const ROW_HEIGHT = 48
const VIEWPORT_HEIGHT = 528
const OVERSCAN = 8

type RowProps = { field: Field }
const FieldRow = memo(function FieldRow({ field }: RowProps) {
  return <div className="virtual-row" role="row">
    <div role="cell"><Link className="field-name-link" to={`/dashboard/fields/${field.id}`}><b>{field.name}</b></Link><small>#{field.id}</small></div>
    <div role="cell">{field.location}</div>
    <div role="cell"><span className="crop-chip">{field.crop}</span></div>
    <div role="cell">{field.areaHa} ha</div>
    <div role="cell">{field.soil}</div>
    <div role="cell">{field.season}</div>
  </div>
})

export default function VirtualizedFields({ fields }: { fields: Field[] }) {
  const [scrollTop, setScrollTop] = useState(0)
  const onScroll = useCallback((event: React.UIEvent<HTMLDivElement>) => {
    setScrollTop(event.currentTarget.scrollTop)
  }, [])
  const start = Math.max(0, Math.floor(scrollTop / ROW_HEIGHT) - OVERSCAN)
  const visibleCount = Math.ceil(VIEWPORT_HEIGHT / ROW_HEIGHT) + OVERSCAN * 2
  const visible = useMemo(() => fields.slice(start, start + visibleCount), [fields, start, visibleCount])

  return <div className="virtual-table" role="table" aria-label="Registered agricultural fields">
    <div className="virtual-header" role="row">
      {['Field', 'Region', 'Crop', 'Area', 'Soil', 'Season'].map(label => <div role="columnheader" key={label}>{label}</div>)}
    </div>
    <div className="virtual-viewport" style={{ height: VIEWPORT_HEIGHT }} onScroll={onScroll}>
      <div style={{ height: fields.length * ROW_HEIGHT, position: 'relative' }}>
        <div style={{ position: 'absolute', top: start * ROW_HEIGHT, left: 0, right: 0 }}>
          {visible.map(field => <FieldRow key={field.id} field={field} />)}
        </div>
      </div>
    </div>
    <div className="virtual-footer">Rendering {visible.length} of {fields.length.toLocaleString()} records · Virtual scrolling enabled</div>
  </div>
}
