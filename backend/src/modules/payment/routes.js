import { Router } from 'express';
import crypto from 'crypto';
import { razorpayInstance, key_id, key_secret } from '../../config/razorpay.js';
import { supabase, assertNoDbError } from '../../config/database.js';
import { requireAuth } from '../../core/authMiddleware.js';

const router = Router();

// Create Razorpay Order (Protected - User must be logged in)
router.post('/create-order', requireAuth, async (req, res) => {
  try {
    const { amount } = req.body;
    if (!amount || amount <= 0) {
      return res.status(400).json({ error: 'Valid payment amount is required.' });
    }

    const receipt = `rcpt_${Date.now()}`;
    const amountInPaise = Math.round(Number(amount) * 100);

    if (razorpayInstance) {
      const options = {
        amount: amountInPaise,
        currency: 'INR',
        receipt,
        payment_capture: 1
      };
      const order = await razorpayInstance.orders.create(options);
      return res.json({
        success: true,
        orderId: order.id,
        amount: order.amount,
        currency: order.currency,
        key: key_id
      });
    }

    const mockOrderId = `order_rzp_${Date.now()}`;
    res.json({
      success: true,
      orderId: mockOrderId,
      amount: amountInPaise,
      currency: 'INR',
      key: key_id,
      isDemoMode: true,
      message: 'Running in Razorpay demo mode. Add real keys in backend/.env for live gateway.'
    });
  } catch (err) {
    console.error('[Razorpay Order Creation Error]:', err);
    res.status(500).json({ error: 'Failed to create payment order.' });
  }
});

// Verify Payment Signature & Confirm Customer Order (Protected)
router.post('/verify-and-confirm', requireAuth, async (req, res) => {
  try {
    const {
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
      items,
      total,
      shippingAddress,
      customerPhone,
      isDemoMode
    } = req.body;

    if (!items || items.length === 0) {
      return res.status(400).json({ error: 'Order items are required.' });
    }

    if (razorpayInstance && !isDemoMode) {
      const generatedSignature = crypto
        .createHmac('sha256', key_secret)
        .update(`${razorpay_order_id}|${razorpay_payment_id}`)
        .digest('hex');

      if (generatedSignature !== razorpay_signature) {
        return res.status(400).json({ error: 'Payment verification failed: Invalid signature.' });
      }
    }

    const orderId = `NLM-${Math.floor(100000 + Math.random() * 900000)}`;
    const newOrder = {
      orderId,
      userId: req.user.id,
      customerName: req.user.name,
      customerEmail: req.user.email,
      customerPhone: customerPhone || req.user.phone || '',
      shippingAddress: shippingAddress || 'Handcrafted Delivery Address',
      items,
      total: Number(total),
      paymentMethod: 'Razorpay Online',
      paymentId: razorpay_payment_id || `pay_${Date.now()}`,
      paymentStatus: 'Paid',
      status: 'Confirmed',
      courierPartner: 'BlueDart Express',
      trackingId: `BD${Math.floor(10000000 + Math.random() * 90000000)}IN`,
      trackingUrl: 'https://www.bluedart.com/tracking',
      createdAt: new Date().toISOString()
    };

    const { data: createdOrder, error: orderErr } = await supabase
      .from('orders')
      .insert(newOrder)
      .select()
      .single();
    assertNoDbError(orderErr, 'Create verified order');

    // Deduct stock from purchased products
    const productIds = [...new Set(items.map(i => i.id).filter(Boolean))];
    if (productIds.length > 0) {
      const { data: products, error: prodErr } = await supabase
        .from('products')
        .select('id, stock')
        .in('id', productIds);
      assertNoDbError(prodErr, 'Fetch products for stock deduction');

      const stockMap = new Map((products || []).map(p => [p.id, p.stock]));
      for (const item of items) {
        const currentStock = stockMap.get(item.id);
        if (currentStock) {
          const updatedStock = Math.max(0, currentStock - (item.quantity || 1));
          stockMap.set(item.id, updatedStock);
        }
      }

      await Promise.all(
        [...stockMap.entries()].map(([id, stock]) =>
          supabase.from('products').update({ stock }).eq('id', id)
        )
      );
    }

    res.status(201).json({
      success: true,
      message: 'Payment verified and order placed successfully!',
      order: createdOrder
    });
  } catch (err) {
    console.error('[Payment Verification Error]:', err);
    res.status(err.status || 500).json({ error: err.message || 'Error during order processing.' });
  }
});

export default router;
