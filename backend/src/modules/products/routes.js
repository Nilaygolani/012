import { Router } from 'express';
import { supabase, assertNoDbError } from '../../config/database.js';
import { requireAdmin } from '../../core/authMiddleware.js';

const router = Router();

const DEFAULT_IMAGE = 'https://images.unsplash.com/photo-1596783049442-9988b4886616?auto=format&fit=crop&w=700&q=80';

function parseImageList(images, image, hoverImage) {
  let imageList = [];
  if (Array.isArray(images)) {
    imageList = images.map(u => String(u || '').trim()).filter(Boolean);
  } else if (typeof images === 'string') {
    imageList = images.split('\n').map(u => u.trim()).filter(Boolean);
  }
  if (image && !imageList.includes(image.trim())) {
    imageList.unshift(image.trim());
  }
  if (hoverImage && !imageList.includes(hoverImage.trim())) {
    imageList.push(hoverImage.trim());
  }
  return imageList;
}

// Public: Get all products (with optional filter & search)
router.get('/', async (req, res) => {
  try {
    const { category, search, sort } = req.query;

    let query = supabase.from('products').select('*');
    if (category && category !== 'all') {
      query = query.ilike('category', category);
    }

    if (sort === 'price-low') {
      query = query.order('price', { ascending: true });
    } else if (sort === 'price-high') {
      query = query.order('price', { ascending: false });
    } else if (sort === 'rating') {
      query = query.order('rating', { ascending: false });
    } else {
      query = query.order('createdAt', { ascending: false });
    }

    const { data, error } = await query;
    assertNoDbError(error, 'Fetch products');

    let list = data || [];
    if (search) {
      const q = search.toLowerCase();
      list = list.filter(p =>
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        (p.craft && p.craft.toLowerCase().includes(q))
      );
    }

    res.json({ count: list.length, products: list });
  } catch (err) {
    res.status(err.status || 500).json({ error: err.message || 'Failed to fetch products.' });
  }
});

// Public: Get product by ID
router.get('/:id', async (req, res) => {
  try {
    const { data: product, error } = await supabase
      .from('products')
      .select('*')
      .eq('id', req.params.id)
      .maybeSingle();
    assertNoDbError(error, 'Fetch product');

    if (!product) {
      return res.status(404).json({ error: 'Product not found.' });
    }
    res.json(product);
  } catch (err) {
    res.status(err.status || 500).json({ error: err.message || 'Failed to fetch product.' });
  }
});

// Admin: Add new product
router.post('/', requireAdmin, async (req, res) => {
  try {
    const {
      name, category, price, originalPrice, stock, inStock,
      sizes, outOfStockSizes, fabric, craft, description,
      image, hoverImage, images, badge, stylingTips, washCare
    } = req.body;

    if (!name || !price || !category) {
      return res.status(400).json({ error: 'Name, price, and category are required.' });
    }

    const imageList = parseImageList(images, image, hoverImage);
    const primaryImage = imageList[0] || image || DEFAULT_IMAGE;
    const secondaryImage = imageList[1] || hoverImage || primaryImage;
    const isActuallyInStock = inStock !== undefined ? Boolean(inStock) : (stock !== undefined ? Number(stock) > 0 : true);

    const newProduct = {
      id: `prod-${Date.now()}`,
      name,
      category,
      price: Number(price),
      originalPrice: originalPrice ? Number(originalPrice) : Number(price),
      stock: stock !== undefined ? Number(stock) : (isActuallyInStock ? 50 : 0),
      inStock: isActuallyInStock,
      rating: 5.0,
      sizes: Array.isArray(sizes) && sizes.length > 0 ? sizes : (category === 'Ethnic Bottoms' ? ['28', '30', '32', '34', '36'] : ['XS', 'S', 'M', 'L', 'XL']),
      outOfStockSizes: Array.isArray(outOfStockSizes) ? outOfStockSizes : [],
      fabric: fabric || '100% Pure Jaipur Cotton',
      craft: craft || 'Handcrafted Artisan Weave',
      description: description || 'Finely tailored contemporary ethnic wear silhouette.',
      stylingTips: stylingTips || 'Style effortlessly with artisanal footwear and subtle silver jewelry.',
      washCare: washCare || 'Gentle cold hand wash with mild liquid detergent. Dry in shade.',
      images: imageList.length > 0 ? imageList : [primaryImage, secondaryImage],
      image: primaryImage,
      hoverImage: secondaryImage,
      badge: badge || 'New Arrival',
      createdAt: new Date().toISOString()
    };

    const { data: created, error } = await supabase
      .from('products')
      .insert(newProduct)
      .select()
      .single();
    assertNoDbError(error, 'Create product');

    res.status(201).json({ message: 'Product created successfully', product: created });
  } catch (err) {
    res.status(err.status || 500).json({ error: err.message || 'Failed to create product.' });
  }
});

// Admin: Edit product
router.put('/:id', requireAdmin, async (req, res) => {
  try {
    const { data: existing, error: findErr } = await supabase
      .from('products')
      .select('*')
      .eq('id', req.params.id)
      .maybeSingle();
    assertNoDbError(findErr, 'Find product for update');

    if (!existing) {
      return res.status(404).json({ error: 'Product not found.' });
    }

    const imageList = req.body.images ? parseImageList(req.body.images) : undefined;
    const primaryImage = imageList && imageList.length > 0 ? imageList[0] : (req.body.image || existing.image);
    const secondaryImage = imageList && imageList.length > 1 ? imageList[1] : (req.body.hoverImage || existing.hoverImage || primaryImage);

    const updatedInStock = req.body.inStock !== undefined
      ? Boolean(req.body.inStock)
      : (req.body.stock !== undefined ? Number(req.body.stock) > 0 : (existing.inStock ?? true));

    const updates = {
      name: req.body.name ?? existing.name,
      category: req.body.category ?? existing.category,
      badge: req.body.badge ?? existing.badge,
      price: req.body.price !== undefined ? Number(req.body.price) : existing.price,
      originalPrice: req.body.originalPrice !== undefined ? Number(req.body.originalPrice) : existing.originalPrice,
      stock: req.body.stock !== undefined ? Number(req.body.stock) : existing.stock,
      inStock: updatedInStock,
      rating: req.body.rating !== undefined ? Number(req.body.rating) : existing.rating,
      sizes: Array.isArray(req.body.sizes) ? req.body.sizes : existing.sizes,
      outOfStockSizes: Array.isArray(req.body.outOfStockSizes) ? req.body.outOfStockSizes : (existing.outOfStockSizes || []),
      fabric: req.body.fabric ?? existing.fabric,
      craft: req.body.craft ?? existing.craft,
      description: req.body.description ?? existing.description,
      stylingTips: req.body.stylingTips ?? existing.stylingTips,
      washCare: req.body.washCare ?? existing.washCare,
      images: imageList && imageList.length > 0 ? imageList : (existing.images || [primaryImage, secondaryImage]),
      image: primaryImage,
      hoverImage: secondaryImage
    };

    const { data: updated, error: updateErr } = await supabase
      .from('products')
      .update(updates)
      .eq('id', req.params.id)
      .select()
      .single();
    assertNoDbError(updateErr, 'Update product');

    res.json({ message: 'Product updated successfully', product: updated });
  } catch (err) {
    res.status(err.status || 500).json({ error: err.message || 'Failed to update product.' });
  }
});

// Admin: Delete product
router.delete('/:id', requireAdmin, async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('products')
      .delete()
      .eq('id', req.params.id)
      .select('id');
    assertNoDbError(error, 'Delete product');

    if (!data || data.length === 0) {
      return res.status(404).json({ error: 'Product not found.' });
    }

    res.json({ message: 'Product deleted successfully.' });
  } catch (err) {
    res.status(err.status || 500).json({ error: err.message || 'Failed to delete product.' });
  }
});

export default router;
