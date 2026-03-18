import React from 'react'
import './App.css'
import { useState, useEffect } from 'react';
import { deleteContent, getContent } from './api';
import Header from './Components/Header'
import FilterBar from './Components/FilterBar'
import ContentTable from './Components/ContentTable'
import ContentModal from './Components/ContentModal'
const App = () => {
  const [records, setRecords] = useState([]);
  const [error, setError] = useState(null);
const [isLoading, setIsLoading] = useState(false);
 const [pagination, setPagination] = useState({});
const [filters, setFilters] = useState({
  search: '',
  subjectTag: '',
  country: '',
  status: '',
  flaggedForReview: '',
});
const [modalOpen, setModalOpen] = useState(false);
const [editingRecord, setEditingRecord] = useState(null);

useEffect(() => {
  fetchData();
}, [filters]);

const fetchData = async () => {
  setIsLoading(true);
 try {
  const res = await getContent(filters);
  if(!res.success){
    throw new Error (`Server responded with status: ${res.status}`)
  }
  setRecords(res.data);
  setPagination(res.pagination);
 } catch (error) {
  setError(error.message)
 } finally {
  setIsLoading(false);
 }
}

const deletefunc = async (id) => {
 
  const confirmed = window.confirm('Are you sure you want to delete this record?');

  if (confirmed) {
    await deleteContent(id);
    fetchData();
  }
}
    console.log('modalOpen state:', modalOpen);
  return (
    <div>
      <Header/>
      <FilterBar filters={filters} setFilters={setFilters} onAddNew={() => { setEditingRecord(null); setModalOpen(true); }}/>
      <ContentTable
      records={records}
      isLoading ={isLoading}
      onEdit={(record) => { setEditingRecord(record); setModalOpen(true);}}
      onDelete={deletefunc}
      />
      {
        modalOpen ? (
          <ContentModal 
          record={editingRecord}
          onClose={() => {setModalOpen(false); setEditingRecord(null)}}
          onSave={fetchData}
          />
      ) : (null)
      }
    </div>
  )
}

export default App