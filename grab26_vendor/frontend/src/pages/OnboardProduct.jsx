import { useState } from 'react';
import { PlusSquare, Upload } from 'lucide-react';
import './OnboardProduct.css';

const CLOTHING_SIZES = ['XS', 'S', 'M', 'L', 'XL', 'XXL', 'Free Size'];
const FOOTWEAR_SIZES = ['5', '6', '7', '8', '9', '10', '11'];
const POT_SIZES = ['Mini', 'Small', 'Medium', 'Large', 'Extra Large'];

const CATEGORY_LIST = [
  'Clothing / Fashion',
  'Footwear',
  'Flower Pots / Planters',
  'Live Plants / Flowers',
  'Jewellery',
  'Home Decor / Handmade Crafts',
  'Candles / Fragrance',
  'Electronics',
  'Accessories / Bags',
  'Beauty / Skincare',
  'Food / Bakery / Homemade',
  'Home & Kitchen',
  'Books / Stationery',
  'Toys / Gifts',
  'Others',
];

const INITIAL_FORM = {
  name: '',
  category: 'Flower Pots / Planters',
  brand: '',
  sku: '',
  mrp: '',
  price: '',
  stock: '',
  weight: '',
  returnable: 'Yes (7 Days)',
  description: '',
  // Dynamic fields
  sizes: [],
  color: '',
  material: '',
  dimensions: '',
  fitType: 'Regular',
  washCare: '',
  drainageHole: 'Yes',
  placement: 'Indoor & Outdoor',
  plantType: 'Indoor',
  potIncluded: 'Yes',
  sunlight: 'Indirect Sunlight',
  watering: '',
  stoneType: '',
  finish: '',
  occasion: 'Daily Wear',
  craftType: '',
  fragile: 'Yes',
  fragrance: '',
  burnTime: '',
  waxType: '',
  warranty: '',
  modelNo: '',
  boxContents: '',
  compartments: '',
  quantityUnit: '',
  skinType: 'All Skin Types',
  ingredients: '',
  expiryDate: '',
  dietType: 'Veg',
  shelfLife: '',
  allergens: '',
  fssaiNo: '',
  packOf: '',
  author: '',
  pages: '',
  language: '',
  ageGroup: '',
  batteryRequired: 'No',
  giftWrap: 'Available',
  specialNote: '',
};

export default function OnboardProduct({ onAddProduct }) {
  const [form, setForm] = useState(INITIAL_FORM);

  const handleSizeToggle = (size) => {
    setForm((prev) => ({
      ...prev,
      sizes: prev.sizes.includes(size)
        ? prev.sizes.filter((s) => s !== size)
        : [...prev.sizes, size],
    }));
  };

  const handleCategoryChange = (e) => {
    setForm((prev) => ({
      ...prev,
      category: e.target.value,
      sizes: [],
    }));
  };

  const setField = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.price || !form.stock) return;

    const newProduct = {
      id: `P-${Math.floor(100 + Math.random() * 900)}`,
      name: form.name,
      category: form.category,
      price: `₹${form.price}`,
      mrp: form.mrp ? `₹${form.mrp}` : '-',
      stock: Number(form.stock),
      sku: form.sku || '-',
      sizes: form.sizes.join(', ') || '-',
      status: Number(form.stock) < 10 ? 'Low Stock' : 'Active',
    };

    if (onAddProduct) onAddProduct(newProduct);
    setForm(INITIAL_FORM);
  };

  return (
    <div className="onboard-wrapper">
      <div className="page-header">
        <div>
          <h1>Onboard New Product</h1>
          <p>Choose your category to fill in specific product details.</p>
        </div>
      </div>

      <div className="panel-card">
        <form className="form-grid" onSubmit={handleSubmit}>
          {/* 1. Basic Details */}
          <div className="section-divider">1. Basic Details</div>

          <div className="form-group">
            <label>Product Name *</label>
            <input
              type="text"
              required
              placeholder="Enter product name"
              value={form.name}
              onChange={(e) => setField('name', e.target.value)}
            />
          </div>

          <div className="form-group">
            <label>Category *</label>
            <select value={form.category} onChange={handleCategoryChange}>
              {CATEGORY_LIST.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label>Brand / Boutique Name</label>
            <input
              type="text"
              placeholder="Enter brand or boutique name"
              value={form.brand}
              onChange={(e) => setField('brand', e.target.value)}
            />
          </div>

          <div className="form-group">
            <label>SKU Code</label>
            <input
              type="text"
              placeholder="Enter SKU code"
              value={form.sku}
              onChange={(e) => setField('sku', e.target.value)}
            />
          </div>

          {/* 2. Dynamic Category-Specific Section */}
          <div className="dynamic-box">
            <div className="dynamic-title">
              {form.category} — Specific Details
            </div>

            <div className="form-grid">
              {form.category === 'Clothing / Fashion' && (
                <>
                  <div className="form-group full">
                    <label>Available Sizes</label>
                    <div className="size-chips">
                      {CLOTHING_SIZES.map((s) => (
                        <button
                          type="button"
                          key={s}
                          className={`size-chip ${form.sizes.includes(s) ? 'selected' : ''}`}
                          onClick={() => handleSizeToggle(s)}
                        >
                          {s}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="form-group">
                    <label>Color</label>
                    <input type="text" placeholder="Enter color" value={form.color} onChange={(e) => setField('color', e.target.value)} />
                  </div>
                  <div className="form-group">
                    <label>Fabric / Material</label>
                    <input type="text" placeholder="Enter fabric or material" value={form.material} onChange={(e) => setField('material', e.target.value)} />
                  </div>
                  <div className="form-group">
                    <label>Fit Type</label>
                    <select value={form.fitType} onChange={(e) => setField('fitType', e.target.value)}>
                      <option>Regular</option>
                      <option>Slim Fit</option>
                      <option>Oversized</option>
                      <option>Relaxed</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>Wash Care</label>
                    <input type="text" placeholder="Enter wash care instructions" value={form.washCare} onChange={(e) => setField('washCare', e.target.value)} />
                  </div>
                </>
              )}

              {form.category === 'Footwear' && (
                <>
                  <div className="form-group full">
                    <label>Available Shoe Sizes (UK/India)</label>
                    <div className="size-chips">
                      {FOOTWEAR_SIZES.map((s) => (
                        <button
                          type="button"
                          key={s}
                          className={`size-chip ${form.sizes.includes(s) ? 'selected' : ''}`}
                          onClick={() => handleSizeToggle(s)}
                        >
                          {s}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="form-group">
                    <label>Color</label>
                    <input type="text" placeholder="Enter color" value={form.color} onChange={(e) => setField('color', e.target.value)} />
                  </div>
                  <div className="form-group">
                    <label>Outer Material</label>
                    <input type="text" placeholder="Enter outer material" value={form.material} onChange={(e) => setField('material', e.target.value)} />
                  </div>
                </>
              )}

              {form.category === 'Flower Pots / Planters' && (
                <>
                  <div className="form-group full">
                    <label>Pot Sizes Available</label>
                    <div className="size-chips">
                      {POT_SIZES.map((s) => (
                        <button
                          type="button"
                          key={s}
                          className={`size-chip ${form.sizes.includes(s) ? 'selected' : ''}`}
                          onClick={() => handleSizeToggle(s)}
                        >
                          {s}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="form-group">
                    <label>Pot Material</label>
                    <input type="text" placeholder="Ceramic, Terracotta, Clay, Plastic" value={form.material} onChange={(e) => setField('material', e.target.value)} />
                  </div>
                  <div className="form-group">
                    <label>Color / Finish</label>
                    <input type="text" placeholder="Enter color or finish" value={form.color} onChange={(e) => setField('color', e.target.value)} />
                  </div>
                  <div className="form-group">
                    <label>Dimensions (Height x Diameter)</label>
                    <input type="text" placeholder="Enter height and diameter in cm/inch" value={form.dimensions} onChange={(e) => setField('dimensions', e.target.value)} />
                  </div>
                  <div className="form-group">
                    <label>Drainage Hole</label>
                    <select value={form.drainageHole} onChange={(e) => setField('drainageHole', e.target.value)}>
                      <option>Yes</option>
                      <option>No</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>Placement</label>
                    <select value={form.placement} onChange={(e) => setField('placement', e.target.value)}>
                      <option>Indoor & Outdoor</option>
                      <option>Indoor Only</option>
                      <option>Outdoor Only</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>Fragile Item</label>
                    <select value={form.fragile} onChange={(e) => setField('fragile', e.target.value)}>
                      <option>Yes</option>
                      <option>No</option>
                    </select>
                  </div>
                </>
              )}

              {form.category === 'Live Plants / Flowers' && (
                <>
                  <div className="form-group">
                    <label>Plant Type</label>
                    <select value={form.plantType} onChange={(e) => setField('plantType', e.target.value)}>
                      <option>Indoor</option>
                      <option>Outdoor</option>
                      <option>Flowering</option>
                      <option>Succulent / Cactus</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>Pot Included</label>
                    <select value={form.potIncluded} onChange={(e) => setField('potIncluded', e.target.value)}>
                      <option>Yes</option>
                      <option>No (Plant Only)</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>Sunlight Requirement</label>
                    <select value={form.sunlight} onChange={(e) => setField('sunlight', e.target.value)}>
                      <option>Indirect Sunlight</option>
                      <option>Direct Sunlight</option>
                      <option>Low Light</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>Watering Frequency</label>
                    <input type="text" placeholder="Enter watering schedule" value={form.watering} onChange={(e) => setField('watering', e.target.value)} />
                  </div>
                </>
              )}

              {form.category === 'Jewellery' && (
                <>
                  <div className="form-group">
                    <label>Base Material</label>
                    <input type="text" placeholder="Enter metal or material" value={form.material} onChange={(e) => setField('material', e.target.value)} />
                  </div>
                  <div className="form-group">
                    <label>Finish / Plating</label>
                    <input type="text" placeholder="Enter finish or plating" value={form.finish} onChange={(e) => setField('finish', e.target.value)} />
                  </div>
                  <div className="form-group">
                    <label>Stone / Bead Type</label>
                    <input type="text" placeholder="Enter stone or bead type" value={form.stoneType} onChange={(e) => setField('stoneType', e.target.value)} />
                  </div>
                  <div className="form-group">
                    <label>Occasion</label>
                    <select value={form.occasion} onChange={(e) => setField('occasion', e.target.value)}>
                      <option>Daily Wear</option>
                      <option>Festive / Traditional</option>
                      <option>Wedding / Bridal</option>
                      <option>Party Wear</option>
                    </select>
                  </div>
                </>
              )}

              {form.category === 'Home Decor / Handmade Crafts' && (
                <>
                  <div className="form-group">
                    <label>Craft Type</label>
                    <input type="text" placeholder="Enter craft type" value={form.craftType} onChange={(e) => setField('craftType', e.target.value)} />
                  </div>
                  <div className="form-group">
                    <label>Material</label>
                    <input type="text" placeholder="Enter material" value={form.material} onChange={(e) => setField('material', e.target.value)} />
                  </div>
                  <div className="form-group">
                    <label>Dimensions (L x W x H)</label>
                    <input type="text" placeholder="Enter dimensions" value={form.dimensions} onChange={(e) => setField('dimensions', e.target.value)} />
                  </div>
                  <div className="form-group">
                    <label>Fragile Item</label>
                    <select value={form.fragile} onChange={(e) => setField('fragile', e.target.value)}>
                      <option>Yes</option>
                      <option>No</option>
                    </select>
                  </div>
                </>
              )}

              {form.category === 'Candles / Fragrance' && (
                <>
                  <div className="form-group">
                    <label>Fragrance / Scent</label>
                    <input type="text" placeholder="Enter fragrance note" value={form.fragrance} onChange={(e) => setField('fragrance', e.target.value)} />
                  </div>
                  <div className="form-group">
                    <label>Wax / Oil Type</label>
                    <input type="text" placeholder="Enter wax or base type" value={form.waxType} onChange={(e) => setField('waxType', e.target.value)} />
                  </div>
                  <div className="form-group">
                    <label>Burn Time / Lasting</label>
                    <input type="text" placeholder="Enter hours or duration" value={form.burnTime} onChange={(e) => setField('burnTime', e.target.value)} />
                  </div>
                  <div className="form-group">
                    <label>Net Quantity (gm / ml)</label>
                    <input type="text" placeholder="Enter quantity" value={form.quantityUnit} onChange={(e) => setField('quantityUnit', e.target.value)} />
                  </div>
                </>
              )}

              {form.category === 'Electronics' && (
                <>
                  <div className="form-group">
                    <label>Model Number / Name</label>
                    <input type="text" placeholder="Enter model number" value={form.modelNo} onChange={(e) => setField('modelNo', e.target.value)} />
                  </div>
                  <div className="form-group">
                    <label>Warranty Period</label>
                    <input type="text" placeholder="Enter warranty period" value={form.warranty} onChange={(e) => setField('warranty', e.target.value)} />
                  </div>
                  <div className="form-group">
                    <label>Color</label>
                    <input type="text" placeholder="Enter color" value={form.color} onChange={(e) => setField('color', e.target.value)} />
                  </div>
                  <div className="form-group">
                    <label>In The Box</label>
                    <input type="text" placeholder="List box contents" value={form.boxContents} onChange={(e) => setField('boxContents', e.target.value)} />
                  </div>
                </>
              )}

              {form.category === 'Accessories / Bags' && (
                <>
                  <div className="form-group">
                    <label>Color</label>
                    <input type="text" placeholder="Enter color" value={form.color} onChange={(e) => setField('color', e.target.value)} />
                  </div>
                  <div className="form-group">
                    <label>Material</label>
                    <input type="text" placeholder="Enter material" value={form.material} onChange={(e) => setField('material', e.target.value)} />
                  </div>
                  <div className="form-group">
                    <label>Dimensions (L x W x H)</label>
                    <input type="text" placeholder="Enter dimensions in cm" value={form.dimensions} onChange={(e) => setField('dimensions', e.target.value)} />
                  </div>
                  <div className="form-group">
                    <label>Compartments</label>
                    <input type="text" placeholder="Number of compartments" value={form.compartments} onChange={(e) => setField('compartments', e.target.value)} />
                  </div>
                </>
              )}

              {form.category === 'Beauty / Skincare' && (
                <>
                  <div className="form-group">
                    <label>Quantity (ml / gm)</label>
                    <input type="text" placeholder="Enter quantity" value={form.quantityUnit} onChange={(e) => setField('quantityUnit', e.target.value)} />
                  </div>
                  <div className="form-group">
                    <label>Skin / Hair Type</label>
                    <select value={form.skinType} onChange={(e) => setField('skinType', e.target.value)}>
                      <option>All Skin Types</option>
                      <option>Oily</option>
                      <option>Dry</option>
                      <option>Sensitive</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>Key Ingredients</label>
                    <input type="text" placeholder="Enter key ingredients" value={form.ingredients} onChange={(e) => setField('ingredients', e.target.value)} />
                  </div>
                  <div className="form-group">
                    <label>Expiry Date</label>
                    <input type="date" value={form.expiryDate} onChange={(e) => setField('expiryDate', e.target.value)} />
                  </div>
                </>
              )}

              {form.category === 'Food / Bakery / Homemade' && (
                <>
                  <div className="form-group">
                    <label>Type</label>
                    <select value={form.dietType} onChange={(e) => setField('dietType', e.target.value)}>
                      <option>Veg</option>
                      <option>Eggless</option>
                      <option>Non-Veg</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>Net Weight / Pack Size</label>
                    <input type="text" placeholder="Enter weight or pieces" value={form.quantityUnit} onChange={(e) => setField('quantityUnit', e.target.value)} />
                  </div>
                  <div className="form-group">
                    <label>Shelf Life</label>
                    <input type="text" placeholder="Enter shelf life" value={form.shelfLife} onChange={(e) => setField('shelfLife', e.target.value)} />
                  </div>
                  <div className="form-group">
                    <label>FSSAI Number (if applicable)</label>
                    <input type="text" placeholder="Enter FSSAI number" value={form.fssaiNo} onChange={(e) => setField('fssaiNo', e.target.value)} />
                  </div>
                  <div className="form-group full">
                    <label>Allergens</label>
                    <input type="text" placeholder="List any allergens" value={form.allergens} onChange={(e) => setField('allergens', e.target.value)} />
                  </div>
                </>
              )}

              {form.category === 'Home & Kitchen' && (
                <>
                  <div className="form-group">
                    <label>Material</label>
                    <input type="text" placeholder="Enter material" value={form.material} onChange={(e) => setField('material', e.target.value)} />
                  </div>
                  <div className="form-group">
                    <label>Dimensions</label>
                    <input type="text" placeholder="Enter dimensions" value={form.dimensions} onChange={(e) => setField('dimensions', e.target.value)} />
                  </div>
                  <div className="form-group">
                    <label>Color</label>
                    <input type="text" placeholder="Enter color" value={form.color} onChange={(e) => setField('color', e.target.value)} />
                  </div>
                  <div className="form-group">
                    <label>Pack Of</label>
                    <input type="text" placeholder="Enter number of items" value={form.packOf} onChange={(e) => setField('packOf', e.target.value)} />
                  </div>
                </>
              )}

              {form.category === 'Books / Stationery' && (
                <>
                  <div className="form-group">
                    <label>Author / Publisher / Brand</label>
                    <input type="text" placeholder="Enter author or brand" value={form.author} onChange={(e) => setField('author', e.target.value)} />
                  </div>
                  <div className="form-group">
                    <label>Pages / Sheet Count</label>
                    <input type="text" placeholder="Enter count" value={form.pages} onChange={(e) => setField('pages', e.target.value)} />
                  </div>
                  <div className="form-group">
                    <label>Language</label>
                    <input type="text" placeholder="Enter language" value={form.language} onChange={(e) => setField('language', e.target.value)} />
                  </div>
                </>
              )}

              {form.category === 'Toys / Gifts' && (
                <>
                  <div className="form-group">
                    <label>Recommended Age Group</label>
                    <input type="text" placeholder="Enter age group" value={form.ageGroup} onChange={(e) => setField('ageGroup', e.target.value)} />
                  </div>
                  <div className="form-group">
                    <label>Material</label>
                    <input type="text" placeholder="Enter material" value={form.material} onChange={(e) => setField('material', e.target.value)} />
                  </div>
                  <div className="form-group">
                    <label>Battery Required</label>
                    <select value={form.batteryRequired} onChange={(e) => setField('batteryRequired', e.target.value)}>
                      <option>No</option>
                      <option>Yes</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>Gift Wrap Option</label>
                    <select value={form.giftWrap} onChange={(e) => setField('giftWrap', e.target.value)}>
                      <option>Available</option>
                      <option>Not Available</option>
                    </select>
                  </div>
                </>
              )}

              {form.category === 'Others' && (
                <>
                  <div className="form-group">
                    <label>Color</label>
                    <input type="text" placeholder="Enter color" value={form.color} onChange={(e) => setField('color', e.target.value)} />
                  </div>
                  <div className="form-group">
                    <label>Material</label>
                    <input type="text" placeholder="Enter material" value={form.material} onChange={(e) => setField('material', e.target.value)} />
                  </div>
                  <div className="form-group">
                    <label>Dimensions</label>
                    <input type="text" placeholder="Enter dimensions" value={form.dimensions} onChange={(e) => setField('dimensions', e.target.value)} />
                  </div>
                  <div className="form-group">
                    <label>Special Note / Custom Field</label>
                    <input type="text" placeholder="Enter any extra detail" value={form.specialNote} onChange={(e) => setField('specialNote', e.target.value)} />
                  </div>
                </>
              )}
            </div>
          </div>

          {/* 3. Pricing & Inventory */}
          <div className="section-divider">2. Pricing & Inventory</div>

          <div className="form-group">
            <label>MRP (₹)</label>
            <input type="number" placeholder="Enter MRP" value={form.mrp} onChange={(e) => setField('mrp', e.target.value)} />
          </div>

          <div className="form-group">
            <label>Selling Price (₹) *</label>
            <input type="number" required placeholder="Enter selling price" value={form.price} onChange={(e) => setField('price', e.target.value)} />
          </div>

          <div className="form-group">
            <label>Stock Quantity *</label>
            <input type="number" required placeholder="Enter stock quantity" value={form.stock} onChange={(e) => setField('stock', e.target.value)} />
          </div>

          <div className="form-group">
            <label>Package Weight (grams)</label>
            <input type="number" placeholder="Enter weight in grams" value={form.weight} onChange={(e) => setField('weight', e.target.value)} />
          </div>

          <div className="form-group">
            <label>Return Policy</label>
            <select value={form.returnable} onChange={(e) => setField('returnable', e.target.value)}>
              <option>Yes (7 Days)</option>
              <option>Replacement Only</option>
              <option>Non-Returnable</option>
            </select>
          </div>

          <div className="form-group full">
            <label>Product Images</label>
            <div className="image-upload-box">
              <Upload size={20} style={{ marginBottom: 6 }} />
              <div>Click to upload or drag product photos (Max 5 images)</div>
            </div>
          </div>

          <div className="form-group full">
            <label>Product Description</label>
            <textarea
              rows="3"
              placeholder="Write key features, care instructions, or usage details"
              value={form.description}
              onChange={(e) => setField('description', e.target.value)}
            />
          </div>

          <div className="form-actions">
            <button type="button" className="btn-secondary" onClick={() => setForm(INITIAL_FORM)}>Clear</button>
            <button type="submit" className="btn-primary">
              <PlusSquare size={17} /> Onboard Product
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}