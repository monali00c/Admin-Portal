import React from 'react'
import { useState } from 'react'
import { createContent, updateContent } from '../api';

const ContentModal = ({ record, onClose, onSave }) => {

    const [formData, setFormData] = useState(
        record ? record : {
            headline: '',
            content: '',
            subjectTag: 'Mathematics',
            topic: '',
            country: 'India',
            curriculum: 'CBSE',
            age: 13,
            status: 'pending_text',
            imageUrl: '',
            flaggedForReview: false,
        }
    );

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData({ ...formData, [name]: type === 'checkbox' ? checked : value });
    };

    const saveFunc = async () => {
        const dataToSend = { ...formData };
        if (!dataToSend.imageUrl) delete dataToSend.imageUrl;
        await (record ? updateContent(record._id, dataToSend) : createContent(dataToSend));
        onSave();
        onClose();
    }

    return (
        <div className="modal-overlay">
            <div className="modal-box">
                <h2>{record ? 'Edit Content' : 'Add New Content'}</h2>

                <div className="form-group">
                    <label>Headline</label>
                    <input type="text" name="headline" value={formData.headline} onChange={handleChange} />
                </div>

                <div className="form-group">
                    <label>Content</label>
                    <textarea name="content" value={formData.content} onChange={handleChange} />
                </div>

                <div className="form-group">
                    <label>Subject</label>
                    <select name="subjectTag" value={formData.subjectTag} onChange={handleChange}>
                        <option value="Mathematics">Mathematics</option>
                        <option value="Physics">Physics</option>
                        <option value="Biology">Biology</option>
                        <option value="Computers">Computers</option>
                    </select>
                </div>

                <div className="form-group">
                    <label>Topic</label>
                    <input type="text" name="topic" value={formData.topic} onChange={handleChange} />
                </div>

                <div className="form-group">
                    <label>Country</label>
                    <input type="text" name="country" value={formData.country} onChange={handleChange} />
                </div>

                <div className="form-group">
                    <label>Curriculum</label>
                    <input type="text" name="curriculum" value={formData.curriculum} onChange={handleChange} />
                </div>

                <div className="form-group">
                    <label>Age</label>
                    <input type="number" name="age" value={formData.age} onChange={handleChange} />
                </div>

                <div className="form-group">
                    <label>Status</label>
                    <select name="status" value={formData.status} onChange={handleChange}>
                        <option value="pending_text">Pending Text</option>
                        <option value="pending_image">Pending Image</option>
                        <option value="final_approval_pending">Final Approval Pending</option>
                        <option value="approved">Approved</option>
                        <option value="rejected">Rejected</option>
                    </select>
                </div>

                <div className="form-group">
                    <label>Image URL</label>
                    <input type="url" name="imageUrl" value={formData.imageUrl} onChange={handleChange} />
                </div>

                <div className="form-group">
                    <div className="checkbox-row">
                        <input type="checkbox" name="flaggedForReview" checked={formData.flaggedForReview} onChange={handleChange} />
                        <label>Flagged For Review</label>
                    </div>
                </div>

                <div className="modal-actions">
                    <button className="btn btn-secondary" type="button" onClick={onClose}>Cancel</button>
                    <button className="btn btn-primary" type="button" onClick={saveFunc}>Save</button>
                </div>
            </div>
        </div>
    )
}

export default ContentModal