import React from 'react'

const FilterBar = ({ filters, setFilters, onAddNew }) => {

    return (
        <div className='filter-bar'>
            <input className='search-input' type="text" value={filters.search} onChange={(e) => setFilters({ ...filters, search: e.target.value })} />

            <select value={filters.subjectTag} onChange={(e) => setFilters({ ...filters, subjectTag: e.target.value })}>

                <option value="">All Subjects</option>
                <option value="Mathematics">Mathematics</option>
                <option value="Computers">Computers</option>
                <option value="Physics">Physics</option>
                <option value="Biology">Biology</option>
                <option value="Chemistry">chemistry</option>
                <option value="History">History</option>
                <option value="Geography">Geography</option>
                <option value="English">English</option>

            </select>
            <select value={filters.country} onChange={(e) => setFilters({ ...filters, country: e.target.value })}>

                <option value="">All Countries</option>
                <option value="India">India</option>
                <option value="China">China</option>
                <option value="Singapore">Singapore</option>
                <option value="Japan">Japan</option>

            </select>

            <select value={filters.status} onChange={(e) => setFilters({ ...filters, status: e.target.value })}>
                <option value="">Status</option>
                <option value="pending_image">pending-image</option>
                <option value="pending_text">pending-text</option>
                <option value="final_approval_pending">Final Approval Pending</option>
                <option value="approved">Approved</option>
            </select>
            <label className='checkbox-label'>
                <input type="checkbox" onChange={(e) => setFilters({
                    ...filters, flaggedForReview: e.target.checked ? 'true' : ''
                })} />Flagged Only
            </label>
            <div className="filter-actions">
                <button className="btn btn-secondary" onClick={() => setFilters({search: '',
  subjectTag: '',
  country: '',
  status: '',
  flaggedForReview: '',})}>Clear Filters</button>
                <button className="btn btn-primary" type='button' onClick={onAddNew}>+ Add New</button>
            </div>
        </div>
    )
}

export default FilterBar;
