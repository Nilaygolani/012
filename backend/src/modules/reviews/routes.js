import { Router } from 'express';
import { supabase, assertNoDbError } from '../../config/database.js';
import { requireAuth, requireAdmin } from '../../core/authMiddleware.js';

const router = Router();

// Public: Get all approved reviews
router.get('/', async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('reviews')
      .select('*')
      .eq('status', 'approved')
      .order('createdAt', { ascending: false });
    assertNoDbError(error, 'Fetch approved reviews');

    const reviews = data || [];
    res.json({ count: reviews.length, reviews });
  } catch (err) {
    res.status(err.status || 500).json({ error: err.message || 'Failed to fetch reviews.' });
  }
});

// Public: Get reviews for a specific product
router.get('/product/:productId', async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('reviews')
      .select('*')
      .eq('productId', req.params.productId)
      .eq('status', 'approved')
      .order('createdAt', { ascending: false });
    assertNoDbError(error, 'Fetch product reviews');

    const reviews = data || [];
    res.json({ count: reviews.length, reviews });
  } catch (err) {
    res.status(err.status || 500).json({ error: err.message || 'Failed to fetch product reviews.' });
  }
});

// User: Get all reviews submitted by the authenticated user
router.get('/my-reviews', requireAuth, async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('reviews')
      .select('*')
      .eq('userId', req.user.id)
      .order('createdAt', { ascending: false });
    assertNoDbError(error, 'Fetch user reviews');

    const reviews = data || [];
    res.json({ count: reviews.length, reviews });
  } catch (err) {
    res.status(err.status || 500).json({ error: err.message || 'Failed to fetch your reviews.' });
  }
});

// User: Submit a Review (Protected)
router.post('/', requireAuth, async (req, res) => {
  try {
    const { productId, productName, rating, comment } = req.body;
    if (!productId || !rating || !comment) {
      return res.status(400).json({ error: 'Product ID, rating (1-5), and comment are required.' });
    }

    const newReview = {
      id: `rev-${Date.now()}`,
      productId,
      productName: productName || 'Artisanal Ethnic Wear',
      userId: req.user.id,
      userName: req.user.name || 'Verified Patron',
      rating: Number(rating),
      comment,
      status: 'approved',
      createdAt: new Date().toISOString()
    };

    const { data: created, error } = await supabase
      .from('reviews')
      .insert(newReview)
      .select()
      .single();
    assertNoDbError(error, 'Submit review');

    res.status(201).json({ message: 'Review submitted successfully', review: created });
  } catch (err) {
    res.status(err.status || 500).json({ error: err.message || 'Failed to submit review.' });
  }
});

// Admin: Get all reviews (including moderation status)
router.get('/admin/all', requireAdmin, async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('reviews')
      .select('*')
      .order('createdAt', { ascending: false });
    assertNoDbError(error, 'Fetch all reviews for admin');

    const reviews = data || [];
    res.json({ count: reviews.length, reviews });
  } catch (err) {
    res.status(err.status || 500).json({ error: err.message || 'Failed to fetch reviews.' });
  }
});

// Admin: Moderate review status (approve / reject)
router.put('/:id/status', requireAdmin, async (req, res) => {
  try {
    const { status } = req.body;
    const { data: updated, error } = await supabase
      .from('reviews')
      .update({ status })
      .eq('id', req.params.id)
      .select()
      .maybeSingle();
    assertNoDbError(error, 'Update review status');

    if (!updated) {
      return res.status(404).json({ error: 'Review not found.' });
    }

    res.json({ message: 'Review status updated', review: updated });
  } catch (err) {
    res.status(err.status || 500).json({ error: err.message || 'Failed to update review status.' });
  }
});

// Admin: Delete review
router.delete('/:id', requireAdmin, async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('reviews')
      .delete()
      .eq('id', req.params.id)
      .select('id');
    assertNoDbError(error, 'Delete review');

    if (!data || data.length === 0) {
      return res.status(404).json({ error: 'Review not found.' });
    }

    res.json({ message: 'Review deleted successfully.' });
  } catch (err) {
    res.status(err.status || 500).json({ error: err.message || 'Failed to delete review.' });
  }
});

export default router;
