const express = require('express');
const mongoose = require('mongoose');
const router = express.Router();
const { body, query, param, validationResult } = require('express-validator')
const Content = require('../models/Content.js');

const handleValidation = (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ success: false, errors: errors.array() });
    } else {
        return null;
    }
};

// GET /api/content 

router.get('/',
    [
        query('subjectTag').optional().isIn([
            'Mathematics', 'Physics', 'Biology', 'Computers',
            'Chemistry', 'History', 'Geography', 'English'
        ]),
        query('status').optional().isIn([
            'pending_image', 'pending_text',
            'final_approval_pending', 'approved', 'rejected'
        ]),
        query('country').optional().isString(),
        query('curriculum').optional().isString(),
        query('flaggedForReview').optional().isIn(['true', 'false']),
        query('minimumAge').optional().isInt({ min: 1 }).toInt(),
        query('maximumAge').optional().isInt({ max: 80 }).toInt(),
        query('search').optional().isString(),
        query('sortBy').optional().isString(),
        query('sortOrder').optional().isIn(['asc', 'desc']),
    ],
    async function (req, res) {
        try {
            const err = handleValidation(req, res);
            if (err) {
                return;
            } else {
                const {
                    subjectTag,
                    status,
                    country,
                    curriculum,
                    flaggedForReview,
                    minimumAge,
                    maximumAge,
                    search,
                    sortBy = 'createdAt',
                    sortOrder = 'desc',
                } = req.query;

                const filter = {};
                if (subjectTag) filter.subjectTag = subjectTag;
                if (status) filter.status = status;
                if (country) filter.country = new RegExp(country, 'i');
                if (curriculum) filter.curriculum = new RegExp(curriculum, 'i');
                if (flaggedForReview !== undefined) filter.flaggedForReview = flaggedForReview === 'true';
                if (minimumAge || maximumAge) {
                    filter.age = {};
                    if (minimumAge) filter.age.$gte = minimumAge;
                    if (maximumAge) filter.age.$lte = maximumAge;
                }
                if (search) {
                    filter.$text = { $search: search };
                }

                const sortObject = { [sortBy]: sortOrder === 'asc' ? 1 : -1 };

                const items = await Content.find(filter)
                    .sort(sortObject)
                    .lean();

                res.json({
                    success: true,
                    data: items,
                    total: items.length,
                })
            }

        } catch (error) {
            res.status(500).json({
                success: false,
                message: error.message
            });
        }
    });

// GET /api/content/stats 
router.get('/stats', async (req, res) => {
    try {
        const [totalDocs, bySubject, byStatus, flaggedCount] = await Promise.all([
            Content.countDocuments(),
            Content.aggregate([{ $group: { _id: '$subjectTag', count: { $sum: 1 } } }, { $sort: { count: -1 } }]),
            Content.aggregate([{ $group: { _id: '$status', count: { $sum: 1 } } }, { $sort: { count: -1 } }]),
            Content.countDocuments({ flaggedForReview: true }),
        ]);

        res.json({
            success: true,
            data: { total: totalDocs, bySubject, byStatus, flaggedCount },
        });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Server error', error: error.message });
    }
});

// GET /api/content/:id (get content by id)
router.get(
    '/:id',
    [param('id').isMongoId().withMessage('Invalid content ID')],
    async (req, res) => {
        try {
            const err = handleValidation(req, res);
            if (!err) {
                const item = await Content.findById(req.params.id);
                if (!item) {
                    return res.status(404).json({ success: false, message: 'Content not found' });
                } else {
                    res.json({ success: true, data: item });
                }
            } else {
                return;
            }

        } catch (error) {
            res.status(500).json({ success: false, message: 'Server error', error: error.message });
        }
    }
);

// PUT /api/content/:id

router.put(
    '/:id',
    [
        param('id').isMongoId(),
        body('headline').optional().trim().isLength({ max: 150 }),
        body('content').optional().trim(),
        body('subjectTag').optional().isIn(['Mathematics', 'Physics', 'Biology', 'Computers', 'Chemistry', 'History', 'Geography', 'English']),
        body('topic').optional().trim(),
        body('country').optional().trim(),
        body('curriculum').optional().trim(),
        body('age').optional().isInt({ min: 1, max: 80 }),
        body('status').optional().isIn(['pending_image', 'pending_text', 'final_approval_pending', 'approved', 'rejected']),
        body('flaggedForReview').optional().isBoolean(),
    ],
    async (req, res) => {
        try {
            const err = handleValidation(req, res);
            if (!err) {
                const item = await Content.findByIdAndUpdate(req.params.id, req.body, {
                    new: true,
                    runValidators: true,
                });
                if (!item) {
                    return res.status(404).json({ success: false, message: 'Content not found' });
                } else {
                    res.json({ success: true, data: item, message: 'Content updated successfully' });
                }
            } else {
                return;
            }

        } catch (error) {
            res.status(500).json({ success: false, message: 'Server error', error: error.message });
        }
    }
);


//POST /api/content

router.post(
    '/',
    [
        body('headline').notEmpty().trim().isLength({ max: 150 }),
        body('content').notEmpty().trim(),
        body('subjectTag').notEmpty().isIn(['Mathematics', 'Physics', 'Biology', 'Computers', 'Chemistry', 'History', 'Geography', 'English']),
        body('topic').notEmpty().trim(),
        body('country').notEmpty().trim(),
        body('curriculum').notEmpty().trim(),
        body('age').isInt({ min: 1, max: 80 }),
        body('status').isIn(['pending_image', 'pending_text', 'final_approval_pending', 'approved', 'rejected']),
        body('imageUrl')
            .optional({ nullable: true, checkFalsy: true })
            .isURL()
            .withMessage('Invalid image URL'),
        body('flaggedForReview').optional().isBoolean(),
    ],
    async function (req, res) {
        try {
            const err = handleValidation(req, res);

            if (err) {
                return;
            } else {
                const item = await Content.create(req.body);
                res.status(201).json({ success: true, data: item, message: 'Content created successfully' });
            }

        } catch (error) {
            res.status(500).json({ success: false, message: 'Server error', error: error.message });
        }
    }
)

// DELETE api/content/:id

router.delete('/:id',
    [
        param('id').notEmpty().isMongoId()
    ],
    async function (req, res) {
        try {
            const err = handleValidation(req, res);
            if (!err) {
                const item = await Content.findByIdAndDelete(req.params.id);
                if (!item) {
                    return res.status(404).json({
                        success: false,
                        message: 'Content not found'
                    });
                } else {
                    res.json({
                        success: true,
                        message: 'Content deleted successfully'
                    })
                }
            } else {
                return;
            }
        } catch (error) {
            res.status(500).json({ success: false, message: 'Server error', error: error.message });
        }
    }
)

// ── DELETE /api/content  (multiple deletes) 

router.delete('/', async function (req, res) {
    try {
        const { ids } = req.body;
        if (!Array.isArray(ids) || ids.length === 0) {
            return res.status(400).json({ success: false, message: 'ids array is required' });
        }
        const invalidIds = ids.filter(id => !mongoose.Types.ObjectId.isValid(id));

        if (invalidIds.length > 0) {
            return res.status(400).json({
                success: false,
                message: 'Invalid IDs provided',
                invalidIds
            });
        }
        const result = await Content.deleteMany({ _id: { $in: ids } });
        res.json({ success: true, message: `Deleted ${result.deletedCount} items` });

    } catch (error) {
        res.status(500).json({ success: false, message: 'Server error', error: error.message });
    }
});
module.exports = router; 