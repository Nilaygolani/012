import { Router } from 'express';
import { supabase, assertNoDbError } from '../../config/database.js';
import { requireAuth, requireAdmin } from '../../core/authMiddleware.js';

const router = Router();

// User: Get My Orders with Tracking Details (Protected)
router.get('/my-orders', requireAuth, async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('orders')
      .select('*')
      .eq('userId', req.user.id)
      .order('createdAt', { ascending: false });
    assertNoDbError(error, 'Fetch user orders');

    const orders = data || [];
    res.json({ count: orders.length, orders });
  } catch (err) {
    res.status(err.status || 500).json({ error: err.message || 'Failed to fetch orders.' });
  }
});

// Admin: Get All Orders (Admin only)
router.get('/', requireAdmin, async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('orders')
      .select('*')
      .order('createdAt', { ascending: false });
    assertNoDbError(error, 'Fetch all orders');

    const orders = data || [];
    res.json({ count: orders.length, orders });
  } catch (err) {
    res.status(err.status || 500).json({ error: err.message || 'Failed to fetch orders.' });
  }
});

// Admin: Upload / Update Courier Tracking ID & Partner
router.put('/:orderId/tracking', requireAdmin, async (req, res) => {
  try {
    const { orderId } = req.params;
    const { courierPartner, trackingId, trackingUrl, status } = req.body;

    if (!trackingId) {
      return res.status(400).json({ error: 'Tracking ID (AWB) is required.' });
    }

    const { data: existing, error: findErr } = await supabase
      .from('orders')
      .select('*')
      .eq('orderId', orderId)
      .maybeSingle();
    assertNoDbError(findErr, 'Find order for tracking');

    if (!existing) {
      return res.status(404).json({ error: 'Order not found.' });
    }

    let nextStatus = existing.status;
    if (status) {
      nextStatus = status;
    } else if (existing.status === 'Confirmed' || existing.status === 'Processing') {
      nextStatus = 'Shipped';
    }

    const updates = {
      courierPartner: courierPartner || existing.courierPartner || 'Delhivery Express',
      trackingId,
      trackingUrl: trackingUrl || `https://www.delhivery.com/track/package/${trackingId}`,
      status: nextStatus
    };

    const { data: updated, error: updateErr } = await supabase
      .from('orders')
      .update(updates)
      .eq('orderId', orderId)
      .select()
      .single();
    assertNoDbError(updateErr, 'Update order tracking');

    res.json({ message: 'Tracking details updated successfully', order: updated });
  } catch (err) {
    res.status(err.status || 500).json({ error: err.message || 'Failed to update tracking.' });
  }
});

// Admin: Update Order Status (Processing, Shipped, Delivered)
router.put('/:orderId/status', requireAdmin, async (req, res) => {
  try {
    const { orderId } = req.params;
    const { status } = req.body;

    if (!status) {
      return res.status(400).json({ error: 'Status is required.' });
    }

    const { data: updated, error } = await supabase
      .from('orders')
      .update({ status })
      .eq('orderId', orderId)
      .select()
      .maybeSingle();
    assertNoDbError(error, 'Update order status');

    if (!updated) {
      return res.status(404).json({ error: 'Order not found.' });
    }

    res.json({ message: 'Order status updated successfully', order: updated });
  } catch (err) {
    res.status(err.status || 500).json({ error: err.message || 'Failed to update order status.' });
  }
});

export default router;
