import { Router } from 'express';
import { supabase, assertNoDbError } from '../../config/database.js';
import { requireAdmin } from '../../core/authMiddleware.js';

const router = Router();

// Admin: Get Analytics Overview
router.get('/dashboard', requireAdmin, async (req, res) => {
  try {
    const [
      { data: orders, error: ordersErr },
      { count: totalProducts, error: productsErr },
      { count: totalCustomers, error: usersErr }
    ] = await Promise.all([
      supabase.from('orders').select('*').order('createdAt', { ascending: false }),
      supabase.from('products').select('id', { count: 'exact', head: true }),
      supabase.from('users').select('id', { count: 'exact', head: true }).neq('role', 'admin')
    ]);

    assertNoDbError(ordersErr, 'Analytics orders fetch');
    assertNoDbError(productsErr, 'Analytics products count');
    assertNoDbError(usersErr, 'Analytics users count');

    const orderList = orders || [];
    const totalRevenue = orderList.reduce((sum, o) => sum + (Number(o.total) || 0), 0);

    const statusCounts = {
      Confirmed: 0,
      Processing: 0,
      Shipped: 0,
      Delivered: 0
    };

    orderList.forEach((o) => {
      if (statusCounts[o.status] !== undefined) {
        statusCounts[o.status]++;
      }
    });

    res.json({
      metrics: {
        totalRevenue,
        totalOrders: orderList.length,
        totalProducts: totalProducts || 0,
        totalCustomers: totalCustomers || 0
      },
      statusCounts,
      recentOrders: orderList.slice(0, 5)
    });
  } catch (err) {
    res.status(err.status || 500).json({ error: err.message || 'Failed to load analytics.' });
  }
});

export default router;
