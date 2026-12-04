import { Router } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { supabase, assertNoDbError } from '../../config/database.js';
import { requireAuth, requireAdmin } from '../../core/authMiddleware.js';

const router = Router();
const JWT_SECRET = process.env.JWT_SECRET || 'nailmores_jwt_secret_key_2026';

function signUserToken(user) {
  return jwt.sign(
    { id: user.id, email: user.email, name: user.name, role: user.role },
    JWT_SECRET,
    { expiresIn: '7d' }
  );
}

function stripPassword(user) {
  const { passwordHash: _, ...userSafe } = user;
  return userSafe;
}

// Register User
router.post('/register', async (req, res) => {
  try {
    const { name, email, password, phone, address } = req.body;
    if (!name || !email || !password) {
      return res.status(400).json({ error: 'Name, email, and password are required.' });
    }

    const normalizedEmail = email.trim().toLowerCase();
    const { data: existing, error: findErr } = await supabase
      .from('users')
      .select('id')
      .ilike('email', normalizedEmail)
      .maybeSingle();
    assertNoDbError(findErr, 'Check existing user');

    if (existing) {
      return res.status(409).json({ error: 'An account with this email already exists.' });
    }

    const passwordHash = await bcrypt.hash(password, 10);
    const newUser = {
      id: `usr-${Date.now()}`,
      name,
      email: normalizedEmail,
      passwordHash,
      role: 'user',
      phone: phone || '',
      address: address || '',
      createdAt: new Date().toISOString()
    };

    const { data: created, error: insertErr } = await supabase
      .from('users')
      .insert(newUser)
      .select()
      .single();
    assertNoDbError(insertErr, 'Register user');

    const token = signUserToken(created);
    res.status(201).json({ message: 'Registration successful', token, user: stripPassword(created) });
  } catch (err) {
    res.status(err.status || 500).json({ error: err.message || 'Registration failed.' });
  }
});

// Login (Works for both regular Users and Admin)
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required.' });
    }

    const { data: user, error } = await supabase
      .from('users')
      .select('*')
      .ilike('email', email.trim())
      .maybeSingle();
    assertNoDbError(error, 'Login user lookup');

    if (!user) {
      return res.status(401).json({ error: 'Invalid email or password.' });
    }

    const isMatch = await bcrypt.compare(password, user.passwordHash);
    if (!isMatch) {
      return res.status(401).json({ error: 'Invalid email or password.' });
    }

    const token = signUserToken(user);
    res.json({ message: 'Login successful', token, user: stripPassword(user) });
  } catch (err) {
    res.status(err.status || 500).json({ error: err.message || 'Login failed.' });
  }
});

// Get Current User Profile (Protected)
router.get('/profile', requireAuth, async (req, res) => {
  try {
    const [{ data: user, error: userErr }, { count, error: orderErr }] = await Promise.all([
      supabase.from('users').select('*').eq('id', req.user.id).maybeSingle(),
      supabase.from('orders').select('orderId', { count: 'exact', head: true }).eq('userId', req.user.id)
    ]);

    assertNoDbError(userErr, 'Fetch user profile');
    assertNoDbError(orderErr, 'Count user orders');

    if (!user) {
      return res.status(404).json({ error: 'User not found.' });
    }

    res.json({ user: stripPassword(user), totalOrders: count || 0 });
  } catch (err) {
    res.status(err.status || 500).json({ error: err.message || 'Failed to fetch profile.' });
  }
});

// Update Profile Details (Protected)
router.put('/profile', requireAuth, async (req, res) => {
  try {
    const { name, phone, address } = req.body;
    const updates = {};
    if (name) updates.name = name;
    if (phone !== undefined) updates.phone = phone;
    if (address !== undefined) updates.address = address;

    let user;
    if (Object.keys(updates).length > 0) {
      const { data, error } = await supabase
        .from('users')
        .update(updates)
        .eq('id', req.user.id)
        .select()
        .maybeSingle();
      assertNoDbError(error, 'Update user profile');
      user = data;
    } else {
      const { data, error } = await supabase
        .from('users')
        .select('*')
        .eq('id', req.user.id)
        .maybeSingle();
      assertNoDbError(error, 'Fetch user profile');
      user = data;
    }

    if (!user) {
      return res.status(404).json({ error: 'User not found.' });
    }

    res.json({ message: 'Profile updated successfully', user: stripPassword(user) });
  } catch (err) {
    res.status(err.status || 500).json({ error: err.message || 'Profile update failed.' });
  }
});

// Admin: Get all registered customers
router.get('/users', requireAdmin, async (req, res) => {
  try {
    const [{ data: users, error: usersErr }, { data: orders, error: ordersErr }] = await Promise.all([
      supabase.from('users').select('id, name, email, role, phone, address, createdAt'),
      supabase.from('orders').select('userId')
    ]);

    assertNoDbError(usersErr, 'Fetch users');
    assertNoDbError(ordersErr, 'Fetch orders for user counts');

    const orderCountMap = new Map();
    for (const o of orders || []) {
      if (o.userId) {
        orderCountMap.set(o.userId, (orderCountMap.get(o.userId) || 0) + 1);
      }
    }

    const customers = (users || []).map((u) => ({
      ...u,
      ordersCount: orderCountMap.get(u.id) || 0
    }));

    res.json({ count: customers.length, users: customers });
  } catch (err) {
    res.status(err.status || 500).json({ error: err.message || 'Failed to fetch users.' });
  }
});

export default router;
