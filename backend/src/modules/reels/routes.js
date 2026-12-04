import { Router } from 'express';
import { supabase, assertNoDbError } from '../../config/database.js';

const router = Router();

// Public: Get all video reels
router.get('/', async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('reels')
      .select('*')
      .order('createdAt', { ascending: false });
    assertNoDbError(error, 'Fetch reels');

    const reels = data || [];
    res.json({ count: reels.length, reels });
  } catch (err) {
    res.status(err.status || 500).json({ error: err.message || 'Failed to fetch reels.' });
  }
});

// Public: Get single reel
router.get('/:id', async (req, res) => {
  try {
    const { data: reel, error } = await supabase
      .from('reels')
      .select('*')
      .eq('id', req.params.id)
      .maybeSingle();
    assertNoDbError(error, 'Fetch single reel');

    if (!reel) {
      return res.status(404).json({ error: 'Reel not found.' });
    }
    res.json(reel);
  } catch (err) {
    res.status(err.status || 500).json({ error: err.message || 'Failed to fetch reel.' });
  }
});

// Admin / Public: Add new video reel drop
router.post('/', async (req, res) => {
  try {
    const { title, videoUrl, coverImage, productId, productName, productPrice, tags } = req.body;

    if (!title || !videoUrl) {
      return res.status(400).json({ error: 'Title and Video URL are required.' });
    }

    let linkedName = productName;
    let linkedPrice = productPrice;
    if (productId && (!linkedName || !linkedPrice)) {
      const { data: matchedProd, error: prodErr } = await supabase
        .from('products')
        .select('name, price')
        .eq('id', productId)
        .maybeSingle();
      assertNoDbError(prodErr, 'Lookup product for reel');

      if (matchedProd) {
        linkedName = matchedProd.name;
        linkedPrice = matchedProd.price;
      }
    }

    const newReel = {
      id: `reel-${Date.now()}`,
      title,
      videoUrl,
      coverImage: coverImage || 'https://images.unsplash.com/photo-1596783049442-9988b4886616?auto=format&fit=crop&w=800&q=80',
      views: '1.2K',
      likes: '120',
      productId: productId || null,
      productName: linkedName || 'Pure Mulmul Kurti',
      productPrice: linkedPrice || 1299,
      tags: Array.isArray(tags) ? tags : (tags ? tags.split(',').map(t => t.trim()) : ['#NailmoresCouture']),
      createdAt: new Date().toISOString()
    };

    const { data: created, error } = await supabase
      .from('reels')
      .insert(newReel)
      .select()
      .single();
    assertNoDbError(error, 'Create reel');

    res.status(201).json({
      message: 'Video reel drop published successfully.',
      reel: created
    });
  } catch (err) {
    res.status(err.status || 500).json({ error: err.message || 'Failed to publish reel.' });
  }
});

// Admin / Public: Delete video reel
router.delete('/:id', async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('reels')
      .delete()
      .eq('id', req.params.id)
      .select('id');
    assertNoDbError(error, 'Delete reel');

    if (!data || data.length === 0) {
      return res.status(404).json({ error: 'Reel not found.' });
    }

    res.json({ message: 'Video reel deleted successfully.' });
  } catch (err) {
    res.status(err.status || 500).json({ error: err.message || 'Failed to delete reel.' });
  }
});

// Public: Like a reel
router.post('/:id/like', async (req, res) => {
  try {
    const { data: reel, error: findErr } = await supabase
      .from('reels')
      .select('id, likes')
      .eq('id', req.params.id)
      .maybeSingle();
    assertNoDbError(findErr, 'Find reel for like');

    if (!reel) {
      return res.status(404).json({ error: 'Reel not found.' });
    }

    const num = (parseInt(String(reel.likes || '0').replace(/[^0-9]/g, ''), 10) || 0) + 1;
    const updatedLikes = `${num}`;

    const { error: updateErr } = await supabase
      .from('reels')
      .update({ likes: updatedLikes })
      .eq('id', req.params.id);
    assertNoDbError(updateErr, 'Increment reel likes');

    res.json({ success: true, likes: updatedLikes });
  } catch (err) {
    res.status(err.status || 500).json({ error: err.message || 'Failed to like reel.' });
  }
});

export default router;
