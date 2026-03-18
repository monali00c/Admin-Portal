import React from 'react'

const ContentTable = ({ records, isLoading, onEdit, onDelete }) => {
  if (isLoading) return <p className="state-message">Loading...</p>
  if (records.length === 0) return <p className="state-message">No records found</p>

  return (
    <div className="table-container">
      <table className="content-table">
        <thead>
          <tr>
            <th>Headline</th>
            <th>Subject</th>
            <th>Topic</th>
            <th>Country</th>
            <th>Age</th>
            <th>Status</th>
            <th>Flagged</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {records.map((record) => (
            <tr key={record._id} className={record.flaggedForReview ? 'row-flagged' : ''}>
              <td>{record.headline}</td>
              <td>{record.subjectTag}</td>
              <td>{record.topic}</td>
              <td>{record.country}</td>
              <td>{record.age}</td>
              <td>
                <span className={`status-badge status-${record.status}`}>
                  {record.status.replace(/_/g, ' ')}
                </span>
              </td>
              <td>
                <span className="flagged-icon">
                  {record.flaggedForReview ? '⚑' : ''}
                </span>
              </td>
              <td className="actions-cell">
                <button className="btn btn-edit" onClick={() => onEdit(record)}>Edit</button>
                <button className="btn btn-delete" onClick={() => onDelete(record._id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default ContentTable