// Store inventory with categories and brand subcategories.
const products = [

  // ==========================================
  // APPLE SMARTPHONES — UK USED
  // ==========================================

  // iPhone XR
  { id: 52, name: 'iPhone XR 64GB', category: 'Smartphones', brand: 'Apple', price: '₦190,000', tag: 'Affordable', image: '/images/iphone-xr.jpg', specifications: { OfficialName: 'iPhone XR', Display: '6.1-inch Liquid Retina HD LCD', Resolution: '1792 × 828 pixels', RefreshRate: '60Hz', Processor: 'Apple A12 Bionic', RAM: '3GB', Storage: '64GB', RearCamera: '12MP Wide Camera', FrontCamera: '7MP TrueDepth Camera', Network: '4G LTE', Build: 'Aluminum frame', WaterResistance: 'IP67', OperatingSystem: 'iOS', Condition: 'UK Used' } },
  { id: 53, name: 'iPhone XR 128GB', category: 'Smartphones', brand: 'Apple', price: '₦220,000', tag: 'Affordable', image: '/images/iphone-xr.jpg', specifications: { OfficialName: 'iPhone XR', Display: '6.1-inch Liquid Retina HD LCD', Resolution: '1792 × 828 pixels', RefreshRate: '60Hz', Processor: 'Apple A12 Bionic', RAM: '3GB', Storage: '128GB', RearCamera: '12MP Wide Camera', FrontCamera: '7MP TrueDepth Camera', Network: '4G LTE', Build: 'Aluminum frame', WaterResistance: 'IP67', OperatingSystem: 'iOS', Condition: 'UK Used' } },
  { id: 54, name: 'iPhone XR 256GB', category: 'Smartphones', brand: 'Apple', price: '₦240,000', tag: 'Affordable', image: '/images/iphone-xr.jpg', specifications: { OfficialName: 'iPhone XR', Display: '6.1-inch Liquid Retina HD LCD', Resolution: '1792 × 828 pixels', RefreshRate: '60Hz', Processor: 'Apple A12 Bionic', RAM: '3GB', Storage: '256GB', RearCamera: '12MP Wide Camera', FrontCamera: '7MP TrueDepth Camera', Network: '4G LTE', Build: 'Aluminum frame', WaterResistance: 'IP67', OperatingSystem: 'iOS', Condition: 'UK Used' } },

  // iPhone 11
  { id: 55, name: 'iPhone 11 64GB', category: 'Smartphones', brand: 'Apple', price: '₦230,000', tag: 'Popular', image: '/images/iphone-11.jpg', specifications: { OfficialName: 'iPhone 11', Display: '6.1-inch Liquid Retina HD LCD', Resolution: '1792 × 828 pixels', RefreshRate: '60Hz', Processor: 'Apple A13 Bionic', RAM: '4GB', Storage: '64GB', RearCamera: 'Dual 12MP Cameras', FrontCamera: '12MP TrueDepth Camera', Network: '4G LTE', Build: 'Aluminum frame', WaterResistance: 'IP68', OperatingSystem: 'iOS', Condition: 'UK Used' } },
  { id: 56, name: 'iPhone 11 128GB', category: 'Smartphones', brand: 'Apple', price: '₦260,000', tag: 'Popular', image: '/images/iphone-11.jpg', specifications: { OfficialName: 'iPhone 11', Display: '6.1-inch Liquid Retina HD LCD', Resolution: '1792 × 828 pixels', RefreshRate: '60Hz', Processor: 'Apple A13 Bionic', RAM: '4GB', Storage: '128GB', RearCamera: 'Dual 12MP Cameras', FrontCamera: '12MP TrueDepth Camera', Network: '4G LTE', Build: 'Aluminum frame', WaterResistance: 'IP68', OperatingSystem: 'iOS', Condition: 'UK Used' } },
  { id: 57, name: 'iPhone 11 256GB', category: 'Smartphones', brand: 'Apple', price: '₦280,000', tag: 'Popular', image: '/images/iphone-11.jpg', specifications: { OfficialName: 'iPhone 11', Display: '6.1-inch Liquid Retina HD LCD', Resolution: '1792 × 828 pixels', RefreshRate: '60Hz', Processor: 'Apple A13 Bionic', RAM: '4GB', Storage: '256GB', RearCamera: 'Dual 12MP Cameras', FrontCamera: '12MP TrueDepth Camera', Network: '4G LTE', Build: 'Aluminum frame', WaterResistance: 'IP68', OperatingSystem: 'iOS', Condition: 'UK Used' } },

  // iPhone 11 Pro
  { id: 58, name: 'iPhone 11 Pro 64GB', category: 'Smartphones', brand: 'Apple', price: '₦290,000', tag: 'Popular', image: '/images/iphone-11-pro.jpg', specifications: { OfficialName: 'iPhone 11 Pro', Display: '5.8-inch Super Retina XDR OLED', Resolution: '2436 × 1125 pixels', RefreshRate: '60Hz', Processor: 'Apple A13 Bionic', RAM: '4GB', Storage: '64GB', RearCamera: 'Triple 12MP Pro Cameras', FrontCamera: '12MP TrueDepth Camera', Network: '4G LTE', Build: 'Stainless steel frame', WaterResistance: 'IP68', OperatingSystem: 'iOS', Condition: 'UK Used' } },
  { id: 59, name: 'iPhone 11 Pro 256GB', category: 'Smartphones', brand: 'Apple', price: '₦325,000', tag: 'Popular', image: '/images/iphone-11-pro.jpg', specifications: { OfficialName: 'iPhone 11 Pro', Display: '5.8-inch Super Retina XDR OLED', Resolution: '2436 × 1125 pixels', RefreshRate: '60Hz', Processor: 'Apple A13 Bionic', RAM: '4GB', Storage: '256GB', RearCamera: 'Triple 12MP Pro Cameras', FrontCamera: '12MP TrueDepth Camera', Network: '4G LTE', Build: 'Stainless steel frame', WaterResistance: 'IP68', OperatingSystem: 'iOS', Condition: 'UK Used' } },
  { id: 60, name: 'iPhone 11 Pro 512GB', category: 'Smartphones', brand: 'Apple', price: '₦350,000', tag: 'Popular', image: '/images/iphone-11-pro.jpg', specifications: { OfficialName: 'iPhone 11 Pro', Display: '5.8-inch Super Retina XDR OLED', Resolution: '2436 × 1125 pixels', RefreshRate: '60Hz', Processor: 'Apple A13 Bionic', RAM: '4GB', Storage: '512GB', RearCamera: 'Triple 12MP Pro Cameras', FrontCamera: '12MP TrueDepth Camera', Network: '4G LTE', Build: 'Stainless steel frame', WaterResistance: 'IP68', OperatingSystem: 'iOS', Condition: 'UK Used' } },

  // iPhone 11 Pro Max
  { id: 61, name: 'iPhone 11 Pro Max 64GB', category: 'Smartphones', brand: 'Apple', price: '₦300,000', tag: 'Popular', image: '/images/iphone-11-pro-max.jpg', specifications: { OfficialName: 'iPhone 11 Pro Max', Display: '6.5-inch Super Retina XDR OLED', Resolution: '2688 × 1242 pixels', RefreshRate: '60Hz', Processor: 'Apple A13 Bionic', RAM: '4GB', Storage: '64GB', RearCamera: 'Triple 12MP Pro Cameras', FrontCamera: '12MP TrueDepth Camera', Network: '4G LTE', Build: 'Stainless steel frame', WaterResistance: 'IP68', OperatingSystem: 'iOS', Condition: 'UK Used' } },
  { id: 62, name: 'iPhone 11 Pro Max 256GB', category: 'Smartphones', brand: 'Apple', price: '₦340,000', tag: 'Popular', image: '/images/iphone-11-pro-max.jpg', specifications: { OfficialName: 'iPhone 11 Pro Max', Display: '6.5-inch Super Retina XDR OLED', Resolution: '2688 × 1242 pixels', RefreshRate: '60Hz', Processor: 'Apple A13 Bionic', RAM: '4GB', Storage: '256GB', RearCamera: 'Triple 12MP Pro Cameras', FrontCamera: '12MP TrueDepth Camera', Network: '4G LTE', Build: 'Stainless steel frame', WaterResistance: 'IP68', OperatingSystem: 'iOS', Condition: 'UK Used' } },
  { id: 63, name: 'iPhone 11 Pro Max 512GB', category: 'Smartphones', brand: 'Apple', price: '₦370,000', tag: 'Popular', image: '/images/iphone-11-pro-max.jpg', specifications: { OfficialName: 'iPhone 11 Pro Max', Display: '6.5-inch Super Retina XDR OLED', Resolution: '2688 × 1242 pixels', RefreshRate: '60Hz', Processor: 'Apple A13 Bionic', RAM: '4GB', Storage: '512GB', RearCamera: 'Triple 12MP Pro Cameras', FrontCamera: '12MP TrueDepth Camera', Network: '4G LTE', Build: 'Stainless steel frame', WaterResistance: 'IP68', OperatingSystem: 'iOS', Condition: 'UK Used' } },

  // iPhone 12
  { id: 64, name: 'iPhone 12 64GB', category: 'Smartphones', brand: 'Apple', price: '₦260,000', tag: 'Popular', image: '/images/iphone-12.jpg', specifications: { OfficialName: 'iPhone 12', Display: '6.1-inch Super Retina XDR OLED', Resolution: '2532 × 1170 pixels', RefreshRate: '60Hz', Processor: 'Apple A14 Bionic', RAM: '4GB', Storage: '64GB', RearCamera: 'Dual 12MP Cameras', FrontCamera: '12MP TrueDepth Camera', Network: '5G', Build: 'Aluminum frame', WaterResistance: 'IP68', OperatingSystem: 'iOS', Condition: 'UK Used' } },
  { id: 65, name: 'iPhone 12 128GB', category: 'Smartphones', brand: 'Apple', price: '₦310,000', tag: 'Popular', image: '/images/iphone-12.jpg', specifications: { OfficialName: 'iPhone 12', Display: '6.1-inch Super Retina XDR OLED', Resolution: '2532 × 1170 pixels', RefreshRate: '60Hz', Processor: 'Apple A14 Bionic', RAM: '4GB', Storage: '128GB', RearCamera: 'Dual 12MP Cameras', FrontCamera: '12MP TrueDepth Camera', Network: '5G', Build: 'Aluminum frame', WaterResistance: 'IP68', OperatingSystem: 'iOS', Condition: 'UK Used' } },
  { id: 66, name: 'iPhone 12 256GB', category: 'Smartphones', brand: 'Apple', price: '₦340,000', tag: 'Popular', image: '/images/iphone-12.jpg', specifications: { OfficialName: 'iPhone 12', Display: '6.1-inch Super Retina XDR OLED', Resolution: '2532 × 1170 pixels', RefreshRate: '60Hz', Processor: 'Apple A14 Bionic', RAM: '4GB', Storage: '256GB', RearCamera: 'Dual 12MP Cameras', FrontCamera: '12MP TrueDepth Camera', Network: '5G', Build: 'Aluminum frame', WaterResistance: 'IP68', OperatingSystem: 'iOS', Condition: 'UK Used' } },

  // iPhone 12 Pro
  { id: 67, name: 'iPhone 12 Pro 128GB', category: 'Smartphones', brand: 'Apple', price: '₦370,000', tag: 'Popular', image: '/images/iphone-12-gold-color.jpg', specifications: { OfficialName: 'iPhone 12 Pro', Display: '6.1-inch Super Retina XDR OLED', Resolution: '2532 × 1170 pixels', RefreshRate: '60Hz', Processor: 'Apple A14 Bionic', RAM: '6GB', Storage: '128GB', RearCamera: 'Triple 12MP Pro Cameras', FrontCamera: '12MP TrueDepth Camera', Network: '5G', Build: 'Stainless steel frame', WaterResistance: 'IP68', OperatingSystem: 'iOS', Condition: 'UK Used' } },
  { id: 68, name: 'iPhone 12 Pro 256GB', category: 'Smartphones', brand: 'Apple', price: '₦390,000', tag: 'Popular', image: '/images/iphone-12-gold-color.jpg', specifications: { OfficialName: 'iPhone 12 Pro', Display: '6.1-inch Super Retina XDR OLED', Resolution: '2532 × 1170 pixels', RefreshRate: '60Hz', Processor: 'Apple A14 Bionic', RAM: '6GB', Storage: '256GB', RearCamera: 'Triple 12MP Pro Cameras', FrontCamera: '12MP TrueDepth Camera', Network: '5G', Build: 'Stainless steel frame', WaterResistance: 'IP68', OperatingSystem: 'iOS', Condition: 'UK Used' } },
  { id: 69, name: 'iPhone 12 Pro 512GB', category: 'Smartphones', brand: 'Apple', price: '₦420,000', tag: 'Popular', image: '/images/iphone-12-gold-color.jpg', specifications: { OfficialName: 'iPhone 12 Pro', Display: '6.1-inch Super Retina XDR OLED', Resolution: '2532 × 1170 pixels', RefreshRate: '60Hz', Processor: 'Apple A14 Bionic', RAM: '6GB', Storage: '512GB', RearCamera: 'Triple 12MP Pro Cameras', FrontCamera: '12MP TrueDepth Camera', Network: '5G', Build: 'Stainless steel frame', WaterResistance: 'IP68', OperatingSystem: 'iOS', Condition: 'UK Used' } },

  // iPhone 12 Pro Max
  { id: 70, name: 'iPhone 12 Pro Max 128GB', category: 'Smartphones', brand: 'Apple', price: '₦455,000', tag: 'Popular', image: '/images/iphone-12-pro-max.jpg', specifications: { OfficialName: 'iPhone 12 Pro Max', Display: '6.7-inch Super Retina XDR OLED', Resolution: '2778 × 1284 pixels', RefreshRate: '60Hz', Processor: 'Apple A14 Bionic', RAM: '6GB', Storage: '128GB', RearCamera: 'Triple 12MP Pro Cameras', FrontCamera: '12MP TrueDepth Camera', Network: '5G', Build: 'Stainless steel frame', WaterResistance: 'IP68', OperatingSystem: 'iOS', Condition: 'UK Used' } },
  { id: 71, name: 'iPhone 12 Pro Max 256GB', category: 'Smartphones', brand: 'Apple', price: '₦500,000', tag: 'Popular', image: '/images/iphone-12-pro-max.jpg', specifications: { OfficialName: 'iPhone 12 Pro Max', Display: '6.7-inch Super Retina XDR OLED', Resolution: '2778 × 1284 pixels', RefreshRate: '60Hz', Processor: 'Apple A14 Bionic', RAM: '6GB', Storage: '256GB', RearCamera: 'Triple 12MP Pro Cameras', FrontCamera: '12MP TrueDepth Camera', Network: '5G', Build: 'Stainless steel frame', WaterResistance: 'IP68', OperatingSystem: 'iOS', Condition: 'UK Used' } },
  { id: 72, name: 'iPhone 12 Pro Max 512GB', category: 'Smartphones', brand: 'Apple', price: '₦540,000', tag: 'Popular', image: '/images/iphone-12-pro-max.jpg', specifications: { OfficialName: 'iPhone 12 Pro Max', Display: '6.7-inch Super Retina XDR OLED', Resolution: '2778 × 1284 pixels', RefreshRate: '60Hz', Processor: 'Apple A14 Bionic', RAM: '6GB', Storage: '512GB', RearCamera: 'Triple 12MP Pro Cameras', FrontCamera: '12MP TrueDepth Camera', Network: '5G', Build: 'Stainless steel frame', WaterResistance: 'IP68', OperatingSystem: 'iOS', Condition: 'UK Used' } },

  // iPhone 13
  { id: 73, name: 'iPhone 13 128GB', category: 'Smartphones', brand: 'Apple', price: '₦370,000', tag: 'Popular', image: '/images/iphone-13.jpg', specifications: { OfficialName: 'iPhone 13', Display: '6.1-inch Super Retina XDR OLED', Resolution: '2532 × 1170 pixels', RefreshRate: '60Hz', Processor: 'Apple A15 Bionic', RAM: '4GB', Storage: '128GB', RearCamera: 'Dual 12MP Cameras', FrontCamera: '12MP TrueDepth Camera', Network: '5G', Build: 'Aluminum frame', WaterResistance: 'IP68', OperatingSystem: 'iOS', Condition: 'UK Used' } },
  { id: 74, name: 'iPhone 13 256GB', category: 'Smartphones', brand: 'Apple', price: '₦410,000', tag: 'Popular', image: '/images/iphone-13.jpg', specifications: { OfficialName: 'iPhone 13', Display: '6.1-inch Super Retina XDR OLED', Resolution: '2532 × 1170 pixels', RefreshRate: '60Hz', Processor: 'Apple A15 Bionic', RAM: '4GB', Storage: '256GB', RearCamera: 'Dual 12MP Cameras', FrontCamera: '12MP TrueDepth Camera', Network: '5G', Build: 'Aluminum frame', WaterResistance: 'IP68', OperatingSystem: 'iOS', Condition: 'UK Used' } },
  { id: 75, name: 'iPhone 13 512GB', category: 'Smartphones', brand: 'Apple', price: '₦460,000', tag: 'Popular', image: '/images/iphone-13.jpg', specifications: { OfficialName: 'iPhone 13', Display: '6.1-inch Super Retina XDR OLED', Resolution: '2532 × 1170 pixels', RefreshRate: '60Hz', Processor: 'Apple A15 Bionic', RAM: '4GB', Storage: '512GB', RearCamera: 'Dual 12MP Cameras', FrontCamera: '12MP TrueDepth Camera', Network: '5G', Build: 'Aluminum frame', WaterResistance: 'IP68', OperatingSystem: 'iOS', Condition: 'UK Used' } },

  // iPhone 13 Pro
  { id: 76, name: 'iPhone 13 Pro 128GB', category: 'Smartphones', brand: 'Apple', price: '₦500,000', tag: 'Popular', image: '/images/iphone-13-pro.jpg', specifications: { OfficialName: 'iPhone 13 Pro', Display: '6.1-inch Super Retina XDR OLED', Resolution: '2532 × 1170 pixels', RefreshRate: 'Up to 120Hz ProMotion', Processor: 'Apple A15 Bionic', RAM: '6GB', Storage: '128GB', RearCamera: 'Triple 12MP Pro Cameras', FrontCamera: '12MP TrueDepth Camera', Network: '5G', Build: 'Stainless steel frame', WaterResistance: 'IP68', OperatingSystem: 'iOS', Condition: 'UK Used' } },
  { id: 77, name: 'iPhone 13 Pro 256GB', category: 'Smartphones', brand: 'Apple', price: '₦540,000', tag: 'Popular', image: '/images/iphone-13-pro.jpg', specifications: { OfficialName: 'iPhone 13 Pro', Display: '6.1-inch Super Retina XDR OLED', Resolution: '2532 × 1170 pixels', RefreshRate: 'Up to 120Hz ProMotion', Processor: 'Apple A15 Bionic', RAM: '6GB', Storage: '256GB', RearCamera: 'Triple 12MP Pro Cameras', FrontCamera: '12MP TrueDepth Camera', Network: '5G', Build: 'Stainless steel frame', WaterResistance: 'IP68', OperatingSystem: 'iOS', Condition: 'UK Used' } },
  { id: 78, name: 'iPhone 13 Pro 512GB', category: 'Smartphones', brand: 'Apple', price: '₦570,000', tag: 'Popular', image: '/images/iphone-13-pro.jpg', specifications: { OfficialName: 'iPhone 13 Pro', Display: '6.1-inch Super Retina XDR OLED', Resolution: '2532 × 1170 pixels', RefreshRate: 'Up to 120Hz ProMotion', Processor: 'Apple A15 Bionic', RAM: '6GB', Storage: '512GB', RearCamera: 'Triple 12MP Pro Cameras', FrontCamera: '12MP TrueDepth Camera', Network: '5G', Build: 'Stainless steel frame', WaterResistance: 'IP68', OperatingSystem: 'iOS', Condition: 'UK Used' } },
  { id: 79, name: 'iPhone 13 Pro 1TB', category: 'Smartphones', brand: 'Apple', price: '₦610,000', tag: 'Popular', image: '/images/iphone-13-pro.jpg', specifications: { OfficialName: 'iPhone 13 Pro', Display: '6.1-inch Super Retina XDR OLED', Resolution: '2532 × 1170 pixels', RefreshRate: 'Up to 120Hz ProMotion', Processor: 'Apple A15 Bionic', RAM: '6GB', Storage: '1TB', RearCamera: 'Triple 12MP Pro Cameras', FrontCamera: '12MP TrueDepth Camera', Network: '5G', Build: 'Stainless steel frame', WaterResistance: 'IP68', OperatingSystem: 'iOS', Condition: 'UK Used' } },

  // Existing iPhone 13 Pro Max — retained
  {
    id: 2,
    name: 'iPhone 13 Pro Max',
    category: 'Smartphones',
    brand: 'Apple',
    price: '₦600,000',
    tag: 'Popular',
    image: '/images/iphone-13-pro-max.jpg',
    specifications: {
      Display: '6.7-inch Super Retina XDR OLED',
      Resolution: '2778 × 1284 pixels',
      RefreshRate: 'Up to 120Hz ProMotion',
      Processor: 'Apple A15 Bionic',
      RAM: '6GB',
      Storage: '128GB / 256GB / 512GB / 1TB',
      RearCamera: '12MP Triple Camera',
      FrontCamera: '12MP TrueDepth',
      Network: '5G',
      Battery: 'Up to 28 hours video playback',
      WaterResistance: 'IP68',
      OperatingSystem: 'iOS'
    }
  },

  // iPhone 14
  { id: 80, name: 'iPhone 14 128GB', category: 'Smartphones', brand: 'Apple', price: '₦450,000', tag: 'Popular', image: '/images/iphone-14.jpg', specifications: { OfficialName: 'iPhone 14', Display: '6.1-inch Super Retina XDR OLED', Resolution: '2532 × 1170 pixels', RefreshRate: '60Hz', Processor: 'Apple A15 Bionic', RAM: '6GB', Storage: '128GB', RearCamera: 'Dual 12MP Cameras', FrontCamera: '12MP TrueDepth Camera', Network: '5G', Build: 'Aluminum frame', WaterResistance: 'IP68', OperatingSystem: 'iOS', Condition: 'UK Used' } },
  { id: 81, name: 'iPhone 14 256GB', category: 'Smartphones', brand: 'Apple', price: '₦530,000', tag: 'Popular', image: '/images/iphone-14.jpg', specifications: { OfficialName: 'iPhone 14', Display: '6.1-inch Super Retina XDR OLED', Resolution: '2532 × 1170 pixels', RefreshRate: '60Hz', Processor: 'Apple A15 Bionic', RAM: '6GB', Storage: '256GB', RearCamera: 'Dual 12MP Cameras', FrontCamera: '12MP TrueDepth Camera', Network: '5G', Build: 'Aluminum frame', WaterResistance: 'IP68', OperatingSystem: 'iOS', Condition: 'UK Used' } },
  { id: 82, name: 'iPhone 14 512GB', category: 'Smartphones', brand: 'Apple', price: '₦580,000', tag: 'Popular', image: '/images/iphone-14.jpg', specifications: { OfficialName: 'iPhone 14', Display: '6.1-inch Super Retina XDR OLED', Resolution: '2532 × 1170 pixels', RefreshRate: '60Hz', Processor: 'Apple A15 Bionic', RAM: '6GB', Storage: '512GB', RearCamera: 'Dual 12MP Cameras', FrontCamera: '12MP TrueDepth Camera', Network: '5G', Build: 'Aluminum frame', WaterResistance: 'IP68', OperatingSystem: 'iOS', Condition: 'UK Used' } },

  // iPhone 14 Plus
  { id: 83, name: 'iPhone 14 Plus 128GB', category: 'Smartphones', brand: 'Apple', price: '₦550,000', tag: 'Popular', image: '/images/iphone-14-plus.webp', specifications: { OfficialName: 'iPhone 14 Plus', Display: '6.7-inch Super Retina XDR OLED', Resolution: '2778 × 1284 pixels', RefreshRate: '60Hz', Processor: 'Apple A15 Bionic', RAM: '6GB', Storage: '128GB', RearCamera: 'Dual 12MP Cameras', FrontCamera: '12MP TrueDepth Camera', Network: '5G', Build: 'Aluminum frame', WaterResistance: 'IP68', OperatingSystem: 'iOS', Condition: 'UK Used' } },
  { id: 84, name: 'iPhone 14 Plus 256GB', category: 'Smartphones', brand: 'Apple', price: '₦600,000', tag: 'Popular', image: '/images/iphone-14-plus.webp', specifications: { OfficialName: 'iPhone 14 Plus', Display: '6.7-inch Super Retina XDR OLED', Resolution: '2778 × 1284 pixels', RefreshRate: '60Hz', Processor: 'Apple A15 Bionic', RAM: '6GB', Storage: '256GB', RearCamera: 'Dual 12MP Cameras', FrontCamera: '12MP TrueDepth Camera', Network: '5G', Build: 'Aluminum frame', WaterResistance: 'IP68', OperatingSystem: 'iOS', Condition: 'UK Used' } },
  { id: 85, name: 'iPhone 14 Plus 512GB', category: 'Smartphones', brand: 'Apple', price: '₦650,000', tag: 'Popular', image: '/images/iphone-14-plus.webp', specifications: { OfficialName: 'iPhone 14 Plus', Display: '6.7-inch Super Retina XDR OLED', Resolution: '2778 × 1284 pixels', RefreshRate: '60Hz', Processor: 'Apple A15 Bionic', RAM: '6GB', Storage: '512GB', RearCamera: 'Dual 12MP Cameras', FrontCamera: '12MP TrueDepth Camera', Network: '5G', Build: 'Aluminum frame', WaterResistance: 'IP68', OperatingSystem: 'iOS', Condition: 'UK Used' } },

  // iPhone 14 Pro
  { id: 86, name: 'iPhone 14 Pro 128GB', category: 'Smartphones', brand: 'Apple', price: '₦660,000', tag: 'Popular', image: '/images/iphone-14-pro.jpg', specifications: { OfficialName: 'iPhone 14 Pro', Display: '6.1-inch Super Retina XDR OLED', Resolution: '2556 × 1179 pixels', RefreshRate: 'Up to 120Hz ProMotion', Processor: 'Apple A16 Bionic', RAM: '6GB', Storage: '128GB', RearCamera: '48MP Main Pro Camera System', FrontCamera: '12MP TrueDepth Camera', Network: '5G', Build: 'Stainless steel frame', WaterResistance: 'IP68', OperatingSystem: 'iOS', Condition: 'UK Used' } },
  { id: 87, name: 'iPhone 14 Pro 256GB', category: 'Smartphones', brand: 'Apple', price: '₦710,000', tag: 'Popular', image: '/images/iphone-14-pro.jpg', specifications: { OfficialName: 'iPhone 14 Pro', Display: '6.1-inch Super Retina XDR OLED', Resolution: '2556 × 1179 pixels', RefreshRate: 'Up to 120Hz ProMotion', Processor: 'Apple A16 Bionic', RAM: '6GB', Storage: '256GB', RearCamera: '48MP Main Pro Camera System', FrontCamera: '12MP TrueDepth Camera', Network: '5G', Build: 'Stainless steel frame', WaterResistance: 'IP68', OperatingSystem: 'iOS', Condition: 'UK Used' } },
  { id: 88, name: 'iPhone 14 Pro 512GB', category: 'Smartphones', brand: 'Apple', price: '₦760,000', tag: 'Popular', image: '/images/iphone-14-pro.jpg', specifications: { OfficialName: 'iPhone 14 Pro', Display: '6.1-inch Super Retina XDR OLED', Resolution: '2556 × 1179 pixels', RefreshRate: 'Up to 120Hz ProMotion', Processor: 'Apple A16 Bionic', RAM: '6GB', Storage: '512GB', RearCamera: '48MP Main Pro Camera System', FrontCamera: '12MP TrueDepth Camera', Network: '5G', Build: 'Stainless steel frame', WaterResistance: 'IP68', OperatingSystem: 'iOS', Condition: 'UK Used' } },
  { id: 89, name: 'iPhone 14 Pro 1TB', category: 'Smartphones', brand: 'Apple', price: '₦820,000', tag: 'Popular', image: '/images/iphone-14-pro.jpg', specifications: { OfficialName: 'iPhone 14 Pro', Display: '6.1-inch Super Retina XDR OLED', Resolution: '2556 × 1179 pixels', RefreshRate: 'Up to 120Hz ProMotion', Processor: 'Apple A16 Bionic', RAM: '6GB', Storage: '1TB', RearCamera: '48MP Main Pro Camera System', FrontCamera: '12MP TrueDepth Camera', Network: '5G', Build: 'Stainless steel frame', WaterResistance: 'IP68', OperatingSystem: 'iOS', Condition: 'UK Used' } },

  // iPhone 14 Pro Max
  { id: 90, name: 'iPhone 14 Pro Max 128GB', category: 'Smartphones', brand: 'Apple', price: '₦760,000', tag: 'Popular', image: '/images/iphone-14-pro-max.webp', specifications: { OfficialName: 'iPhone 14 Pro Max', Display: '6.7-inch Super Retina XDR OLED', Resolution: '2796 × 1290 pixels', RefreshRate: 'Up to 120Hz ProMotion', Processor: 'Apple A16 Bionic', RAM: '6GB', Storage: '128GB', RearCamera: '48MP Main Pro Camera System', FrontCamera: '12MP TrueDepth Camera', Network: '5G', Build: 'Stainless steel frame', WaterResistance: 'IP68', OperatingSystem: 'iOS', Condition: 'UK Used' } },
  { id: 91, name: 'iPhone 14 Pro Max 256GB', category: 'Smartphones', brand: 'Apple', price: '₦810,000', tag: 'Popular', image: '/images/iphone-14-pro-max.webp', specifications: { OfficialName: 'iPhone 14 Pro Max', Display: '6.7-inch Super Retina XDR OLED', Resolution: '2796 × 1290 pixels', RefreshRate: 'Up to 120Hz ProMotion', Processor: 'Apple A16 Bionic', RAM: '6GB', Storage: '256GB', RearCamera: '48MP Main Pro Camera System', FrontCamera: '12MP TrueDepth Camera', Network: '5G', Build: 'Stainless steel frame', WaterResistance: 'IP68', OperatingSystem: 'iOS', Condition: 'UK Used' } },
  { id: 92, name: 'iPhone 14 Pro Max 512GB', category: 'Smartphones', brand: 'Apple', price: '₦860,000', tag: 'Popular', image: '/images/iphone-14-pro-max.webp', specifications: { OfficialName: 'iPhone 14 Pro Max', Display: '6.7-inch Super Retina XDR OLED', Resolution: '2796 × 1290 pixels', RefreshRate: 'Up to 120Hz ProMotion', Processor: 'Apple A16 Bionic', RAM: '6GB', Storage: '512GB', RearCamera: '48MP Main Pro Camera System', FrontCamera: '12MP TrueDepth Camera', Network: '5G', Build: 'Stainless steel frame', WaterResistance: 'IP68', OperatingSystem: 'iOS', Condition: 'UK Used' } },
  { id: 93, name: 'iPhone 14 Pro Max 1TB', category: 'Smartphones', brand: 'Apple', price: '₦910,000', tag: 'Popular', image: '/images/iphone-14-pro-max.webp', specifications: { OfficialName: 'iPhone 14 Pro Max', Display: '6.7-inch Super Retina XDR OLED', Resolution: '2796 × 1290 pixels', RefreshRate: 'Up to 120Hz ProMotion', Processor: 'Apple A16 Bionic', RAM: '6GB', Storage: '1TB', RearCamera: '48MP Main Pro Camera System', FrontCamera: '12MP TrueDepth Camera', Network: '5G', Build: 'Stainless steel frame', WaterResistance: 'IP68', OperatingSystem: 'iOS', Condition: 'UK Used' } },

  // iPhone 15
  { id: 94, name: 'iPhone 15 128GB', category: 'Smartphones', brand: 'Apple', price: '₦650,000', tag: 'Popular', image: '/images/iphone-15.webp', specifications: { OfficialName: 'iPhone 15', Display: '6.1-inch Super Retina XDR OLED', Resolution: '2556 × 1179 pixels', RefreshRate: '60Hz', Processor: 'Apple A16 Bionic', RAM: '6GB', Storage: '128GB', RearCamera: '48MP Main Dual-Camera System', FrontCamera: '12MP TrueDepth Camera', Network: '5G', Build: 'Aluminum frame', WaterResistance: 'IP68', OperatingSystem: 'iOS', Condition: 'UK Used' } },
  { id: 95, name: 'iPhone 15 256GB', category: 'Smartphones', brand: 'Apple', price: '₦700,000', tag: 'Popular', image: '/images/iphone-15.webp', specifications: { OfficialName: 'iPhone 15', Display: '6.1-inch Super Retina XDR OLED', Resolution: '2556 × 1179 pixels', RefreshRate: '60Hz', Processor: 'Apple A16 Bionic', RAM: '6GB', Storage: '256GB', RearCamera: '48MP Main Dual-Camera System', FrontCamera: '12MP TrueDepth Camera', Network: '5G', Build: 'Aluminum frame', WaterResistance: 'IP68', OperatingSystem: 'iOS', Condition: 'UK Used' } },
  { id: 96, name: 'iPhone 15 512GB', category: 'Smartphones', brand: 'Apple', price: '₦750,000', tag: 'Popular', image: '/images/iphone-15.webp', specifications: { OfficialName: 'iPhone 15', Display: '6.1-inch Super Retina XDR OLED', Resolution: '2556 × 1179 pixels', RefreshRate: '60Hz', Processor: 'Apple A16 Bionic', RAM: '6GB', Storage: '512GB', RearCamera: '48MP Main Dual-Camera System', FrontCamera: '12MP TrueDepth Camera', Network: '5G', Build: 'Aluminum frame', WaterResistance: 'IP68', OperatingSystem: 'iOS', Condition: 'UK Used' } },

  // iPhone 15 Plus
  { id: 97, name: 'iPhone 15 Plus 128GB', category: 'Smartphones', brand: 'Apple', price: '₦760,000', tag: 'Popular', image: '/images/iphone-15-plus.jpg', specifications: { OfficialName: 'iPhone 15 Plus', Display: '6.7-inch Super Retina XDR OLED', Resolution: '2796 × 1290 pixels', RefreshRate: '60Hz', Processor: 'Apple A16 Bionic', RAM: '6GB', Storage: '128GB', RearCamera: '48MP Main Dual-Camera System', FrontCamera: '12MP TrueDepth Camera', Network: '5G', Build: 'Aluminum frame', WaterResistance: 'IP68', OperatingSystem: 'iOS', Condition: 'UK Used' } },
  { id: 98, name: 'iPhone 15 Plus 256GB', category: 'Smartphones', brand: 'Apple', price: '₦810,000', tag: 'Popular', image: '/images/iphone-15-plus.jpg', specifications: { OfficialName: 'iPhone 15 Plus', Display: '6.7-inch Super Retina XDR OLED', Resolution: '2796 × 1290 pixels', RefreshRate: '60Hz', Processor: 'Apple A16 Bionic', RAM: '6GB', Storage: '256GB', RearCamera: '48MP Main Dual-Camera System', FrontCamera: '12MP TrueDepth Camera', Network: '5G', Build: 'Aluminum frame', WaterResistance: 'IP68', OperatingSystem: 'iOS', Condition: 'UK Used' } },
  { id: 99, name: 'iPhone 15 Plus 512GB', category: 'Smartphones', brand: 'Apple', price: '₦870,000', tag: 'Popular', image: '/images/iphone-15-plus.jpg', specifications: { OfficialName: 'iPhone 15 Plus', Display: '6.7-inch Super Retina XDR OLED', Resolution: '2796 × 1290 pixels', RefreshRate: '60Hz', Processor: 'Apple A16 Bionic', RAM: '6GB', Storage: '512GB', RearCamera: '48MP Main Dual-Camera System', FrontCamera: '12MP TrueDepth Camera', Network: '5G', Build: 'Aluminum frame', WaterResistance: 'IP68', OperatingSystem: 'iOS', Condition: 'UK Used' } },

  // iPhone 15 Pro
  { id: 100, name: 'iPhone 15 Pro 128GB', category: 'Smartphones', brand: 'Apple', price: '₦830,000', tag: 'Popular', image: '/images/iphone-15-pro.jpg', specifications: { OfficialName: 'iPhone 15 Pro', Display: '6.1-inch Super Retina XDR OLED', Resolution: '2556 × 1179 pixels', RefreshRate: 'Up to 120Hz ProMotion', Processor: 'Apple A17 Pro', RAM: '8GB', Storage: '128GB', RearCamera: '48MP Main Pro Camera System', FrontCamera: '12MP TrueDepth Camera', Network: '5G', Build: 'Titanium frame', WaterResistance: 'IP68', OperatingSystem: 'iOS', Condition: 'UK Used' } },
  { id: 101, name: 'iPhone 15 Pro 256GB', category: 'Smartphones', brand: 'Apple', price: '₦870,000', tag: 'Popular', image: '/images/iphone-15-pro.jpg', specifications: { OfficialName: 'iPhone 15 Pro', Display: '6.1-inch Super Retina XDR OLED', Resolution: '2556 × 1179 pixels', RefreshRate: 'Up to 120Hz ProMotion', Processor: 'Apple A17 Pro', RAM: '8GB', Storage: '256GB', RearCamera: '48MP Main Pro Camera System', FrontCamera: '12MP TrueDepth Camera', Network: '5G', Build: 'Titanium frame', WaterResistance: 'IP68', OperatingSystem: 'iOS', Condition: 'UK Used' } },
  { id: 102, name: 'iPhone 15 Pro 512GB', category: 'Smartphones', brand: 'Apple', price: '₦920,000', tag: 'Popular', image: '/images/iphone-15-pro.jpg', specifications: { OfficialName: 'iPhone 15 Pro', Display: '6.1-inch Super Retina XDR OLED', Resolution: '2556 × 1179 pixels', RefreshRate: 'Up to 120Hz ProMotion', Processor: 'Apple A17 Pro', RAM: '8GB', Storage: '512GB', RearCamera: '48MP Main Pro Camera System', FrontCamera: '12MP TrueDepth Camera', Network: '5G', Build: 'Titanium frame', WaterResistance: 'IP68', OperatingSystem: 'iOS', Condition: 'UK Used' } },
  { id: 103, name: 'iPhone 15 Pro 1TB', category: 'Smartphones', brand: 'Apple', price: '₦970,000', tag: 'Popular', image: '/images/iphone-15-pro.jpg', specifications: { OfficialName: 'iPhone 15 Pro', Display: '6.1-inch Super Retina XDR OLED', Resolution: '2556 × 1179 pixels', RefreshRate: 'Up to 120Hz ProMotion', Processor: 'Apple A17 Pro', RAM: '8GB', Storage: '1TB', RearCamera: '48MP Main Pro Camera System', FrontCamera: '12MP TrueDepth Camera', Network: '5G', Build: 'Titanium frame', WaterResistance: 'IP68', OperatingSystem: 'iOS', Condition: 'UK Used' } },

  // iPhone 15 Pro Max
  { id: 104, name: 'iPhone 15 Pro Max 256GB', category: 'Smartphones', brand: 'Apple', price: '₦980,000', tag: 'Featured', image: '/images/iphone-15-pro-max.jpg', specifications: { OfficialName: 'iPhone 15 Pro Max', Display: '6.7-inch Super Retina XDR OLED', Resolution: '2796 × 1290 pixels', RefreshRate: 'Up to 120Hz ProMotion', Processor: 'Apple A17 Pro', RAM: '8GB', Storage: '256GB', RearCamera: '48MP Main Pro Camera System', FrontCamera: '12MP TrueDepth Camera', Network: '5G', Build: 'Titanium frame', WaterResistance: 'IP68', OperatingSystem: 'iOS', Condition: 'UK Used' } },
  { id: 105, name: 'iPhone 15 Pro Max 512GB', category: 'Smartphones', brand: 'Apple', price: '₦1,080,000', tag: 'Featured', image: '/images/iphone-15-pro-max.jpg', specifications: { OfficialName: 'iPhone 15 Pro Max', Display: '6.7-inch Super Retina XDR OLED', Resolution: '2796 × 1290 pixels', RefreshRate: 'Up to 120Hz ProMotion', Processor: 'Apple A17 Pro', RAM: '8GB', Storage: '512GB', RearCamera: '48MP Main Pro Camera System', FrontCamera: '12MP TrueDepth Camera', Network: '5G', Build: 'Titanium frame', WaterResistance: 'IP68', OperatingSystem: 'iOS', Condition: 'UK Used' } },
  { id: 106, name: 'iPhone 15 Pro Max 1TB', category: 'Smartphones', brand: 'Apple', price: '₦1,200,000', tag: 'Featured', image: '/images/iphone-15-pro-max.jpg', specifications: { OfficialName: 'iPhone 15 Pro Max', Display: '6.7-inch Super Retina XDR OLED', Resolution: '2796 × 1290 pixels', RefreshRate: 'Up to 120Hz ProMotion', Processor: 'Apple A17 Pro', RAM: '8GB', Storage: '1TB', RearCamera: '48MP Main Pro Camera System', FrontCamera: '12MP TrueDepth Camera', Network: '5G', Build: 'Titanium frame', WaterResistance: 'IP68', OperatingSystem: 'iOS', Condition: 'UK Used' } },

  // iPhone 16
  { id: 107, name: 'iPhone 16 128GB', category: 'Smartphones', brand: 'Apple', price: '₦850,000', tag: 'Popular', image: '/images/iphone-16-series.jpg', specifications: { OfficialName: 'iPhone 16', Display: '6.1-inch Super Retina XDR OLED', Resolution: '2556 × 1179 pixels', RefreshRate: '60Hz', Processor: 'Apple A18', RAM: '8GB', Storage: '128GB', RearCamera: '48MP Fusion Dual-Camera System', FrontCamera: '12MP TrueDepth Camera', Network: '5G', Build: 'Aluminum frame', WaterResistance: 'IP68', OperatingSystem: 'iOS', Condition: 'UK Used' } },
  { id: 108, name: 'iPhone 16 256GB', category: 'Smartphones', brand: 'Apple', price: '₦930,000', tag: 'Popular', image: '/images/iphone-16-series.jpg', specifications: { OfficialName: 'iPhone 16', Display: '6.1-inch Super Retina XDR OLED', Resolution: '2556 × 1179 pixels', RefreshRate: '60Hz', Processor: 'Apple A18', RAM: '8GB', Storage: '256GB', RearCamera: '48MP Fusion Dual-Camera System', FrontCamera: '12MP TrueDepth Camera', Network: '5G', Build: 'Aluminum frame', WaterResistance: 'IP68', OperatingSystem: 'iOS', Condition: 'UK Used' } },
  { id: 109, name: 'iPhone 16 512GB', category: 'Smartphones', brand: 'Apple', price: '₦1,030,000', tag: 'Popular', image: '/images/iphone-16-series.jpg', specifications: { OfficialName: 'iPhone 16', Display: '6.1-inch Super Retina XDR OLED', Resolution: '2556 × 1179 pixels', RefreshRate: '60Hz', Processor: 'Apple A18', RAM: '8GB', Storage: '512GB', RearCamera: '48MP Fusion Dual-Camera System', FrontCamera: '12MP TrueDepth Camera', Network: '5G', Build: 'Aluminum frame', WaterResistance: 'IP68', OperatingSystem: 'iOS', Condition: 'UK Used' } },

  // iPhone 16 Plus
  { id: 110, name: 'iPhone 16 Plus 128GB', category: 'Smartphones', brand: 'Apple', price: '₦950,000', tag: 'Popular', image: '/images/iphone-16-plus.jpg', specifications: { OfficialName: 'iPhone 16 Plus', Display: '6.7-inch Super Retina XDR OLED', Resolution: '2796 × 1290 pixels', RefreshRate: '60Hz', Processor: 'Apple A18', RAM: '8GB', Storage: '128GB', RearCamera: '48MP Fusion Dual-Camera System', FrontCamera: '12MP TrueDepth Camera', Network: '5G', Build: 'Aluminum frame', WaterResistance: 'IP68', OperatingSystem: 'iOS', Condition: 'UK Used' } },
  { id: 111, name: 'iPhone 16 Plus 256GB', category: 'Smartphones', brand: 'Apple', price: '₦1,050,000', tag: 'Popular', image: '/images/iphone-16-plus.jpg', specifications: { OfficialName: 'iPhone 16 Plus', Display: '6.7-inch Super Retina XDR OLED', Resolution: '2796 × 1290 pixels', RefreshRate: '60Hz', Processor: 'Apple A18', RAM: '8GB', Storage: '256GB', RearCamera: '48MP Fusion Dual-Camera System', FrontCamera: '12MP TrueDepth Camera', Network: '5G', Build: 'Aluminum frame', WaterResistance: 'IP68', OperatingSystem: 'iOS', Condition: 'UK Used' } },
  { id: 112, name: 'iPhone 16 Plus 512GB', category: 'Smartphones', brand: 'Apple', price: '₦1,130,000', tag: 'Popular', image: '/images/iphone-16-plus.jpg', specifications: { OfficialName: 'iPhone 16 Plus', Display: '6.7-inch Super Retina XDR OLED', Resolution: '2796 × 1290 pixels', RefreshRate: '60Hz', Processor: 'Apple A18', RAM: '8GB', Storage: '512GB', RearCamera: '48MP Fusion Dual-Camera System', FrontCamera: '12MP TrueDepth Camera', Network: '5G', Build: 'Aluminum frame', WaterResistance: 'IP68', OperatingSystem: 'iOS', Condition: 'UK Used' } },

  // iPhone 16 Pro
  { id: 113, name: 'iPhone 16 Pro 128GB', category: 'Smartphones', brand: 'Apple', price: '₦1,050,000', tag: 'Featured', image: '/images/iphone-16-pro.jpg', specifications: { OfficialName: 'iPhone 16 Pro', Display: '6.3-inch Super Retina XDR OLED', Resolution: '2622 × 1206 pixels', RefreshRate: 'Up to 120Hz ProMotion', Processor: 'Apple A18 Pro', RAM: '8GB', Storage: '128GB', RearCamera: '48MP Fusion Pro Camera System', FrontCamera: '12MP TrueDepth Camera', Network: '5G', Build: 'Titanium frame', WaterResistance: 'IP68', OperatingSystem: 'iOS', Condition: 'UK Used' } },
  { id: 114, name: 'iPhone 16 Pro 256GB', category: 'Smartphones', brand: 'Apple', price: '₦1,100,000', tag: 'Featured', image: '/images/iphone-16-pro.jpg', specifications: { OfficialName: 'iPhone 16 Pro', Display: '6.3-inch Super Retina XDR OLED', Resolution: '2622 × 1206 pixels', RefreshRate: 'Up to 120Hz ProMotion', Processor: 'Apple A18 Pro', RAM: '8GB', Storage: '256GB', RearCamera: '48MP Fusion Pro Camera System', FrontCamera: '12MP TrueDepth Camera', Network: '5G', Build: 'Titanium frame', WaterResistance: 'IP68', OperatingSystem: 'iOS', Condition: 'UK Used' } },
  { id: 115, name: 'iPhone 16 Pro 512GB', category: 'Smartphones', brand: 'Apple', price: '₦1,330,000', tag: 'Featured', image: '/images/iphone-16-pro.jpg', specifications: { OfficialName: 'iPhone 16 Pro', Display: '6.3-inch Super Retina XDR OLED', Resolution: '2622 × 1206 pixels', RefreshRate: 'Up to 120Hz ProMotion', Processor: 'Apple A18 Pro', RAM: '8GB', Storage: '512GB', RearCamera: '48MP Fusion Pro Camera System', FrontCamera: '12MP TrueDepth Camera', Network: '5G', Build: 'Titanium frame', WaterResistance: 'IP68', OperatingSystem: 'iOS', Condition: 'UK Used' } },

  // iPhone 16 Pro Max
  { id: 116, name: 'iPhone 16 Pro Max 256GB', category: 'Smartphones', brand: 'Apple', price: '₦1,250,000', tag: 'Featured', image: '/images/iphone-16-pro-max.jpg', specifications: { OfficialName: 'iPhone 16 Pro Max', Display: '6.9-inch Super Retina XDR OLED', Resolution: '2868 × 1320 pixels', RefreshRate: 'Up to 120Hz ProMotion', Processor: 'Apple A18 Pro', RAM: '8GB', Storage: '256GB', RearCamera: '48MP Fusion Pro Camera System', FrontCamera: '12MP TrueDepth Camera', Network: '5G', Build: 'Titanium frame', WaterResistance: 'IP68', OperatingSystem: 'iOS', Condition: 'UK Used' } },
  { id: 117, name: 'iPhone 16 Pro Max 512GB', category: 'Smartphones', brand: 'Apple', price: '₦1,380,000', tag: 'Featured', image: '/images/iphone-16-pro-max.jpg', specifications: { OfficialName: 'iPhone 16 Pro Max', Display: '6.9-inch Super Retina XDR OLED', Resolution: '2868 × 1320 pixels', RefreshRate: 'Up to 120Hz ProMotion', Processor: 'Apple A18 Pro', RAM: '8GB', Storage: '512GB', RearCamera: '48MP Fusion Pro Camera System', FrontCamera: '12MP TrueDepth Camera', Network: '5G', Build: 'Titanium frame', WaterResistance: 'IP68', OperatingSystem: 'iOS', Condition: 'UK Used' } },
  { id: 118, name: 'iPhone 16 Pro Max 1TB', category: 'Smartphones', brand: 'Apple', price: '₦1,500,000', tag: 'Featured', image: '/images/iphone-16-pro-max.jpg', specifications: { OfficialName: 'iPhone 16 Pro Max', Display: '6.9-inch Super Retina XDR OLED', Resolution: '2868 × 1320 pixels', RefreshRate: 'Up to 120Hz ProMotion', Processor: 'Apple A18 Pro', RAM: '8GB', Storage: '1TB', RearCamera: '48MP Fusion Pro Camera System', FrontCamera: '12MP TrueDepth Camera', Network: '5G', Build: 'Titanium frame', WaterResistance: 'IP68', OperatingSystem: 'iOS', Condition: 'UK Used' } },

  // Existing iPhone 17 Air — retained
  {
    id: 7,
    name: 'iPhone 17 Air',
    category: 'Smartphones',
    brand: 'Apple',
    price: '₦1,205,000',
    tag: 'New Arrival',
    image: '/images/iphone-17-air.jpg',
    specifications: {
      OfficialName: 'iPhone Air',
      Display: '6.5-inch Super Retina XDR OLED',
      Resolution: '2736 × 1260 pixels',
      RefreshRate: 'Up to 120Hz ProMotion',
      Processor: 'Apple A19 Pro',
      RAM: '12GB',
      Storage: '256GB / 512GB / 1TB',
      RearCamera: '48MP Fusion Camera',
      FrontCamera: '18MP Center Stage Camera',
      Network: '5G',
      Build: 'Titanium frame',
      WaterResistance: 'IP68',
      OperatingSystem: 'iOS'
    }
  },

  // iPhone 17 Pro
  { id: 119, name: 'iPhone 17 Pro 256GB', category: 'Smartphones', brand: 'Apple', price: '₦1,450,000', tag: 'New Arrival', image: '/images/iphone-17-pro.jpg', specifications: { Storage: '256GB', Condition: 'UK Used' } },

  // iPhone 17 Pro Max
  { id: 120, name: 'iPhone 17 Pro Max 256GB', category: 'Smartphones', brand: 'Apple', price: '₦1,600,000', tag: 'New Arrival', image: '/images/iphone-17-pro-max.webp', specifications: { Storage: '256GB', Condition: 'UK Used' } },
  { id: 121, name: 'iPhone 17 Pro Max 512GB', category: 'Smartphones', brand: 'Apple', price: '₦1,850,000', tag: 'New Arrival', image: '/images/iphone-17-pro-max.webp', specifications: { Storage: '512GB', Condition: 'UK Used' } },
  { id: 122, name: 'iPhone 17 Pro Max 1TB', category: 'Smartphones', brand: 'Apple', price: '₦2,000,000', tag: 'New Arrival', image: '/images/iphone-17-pro-max.webp', specifications: { Storage: '1TB', Condition: 'UK Used' } },
  { id: 123, name: 'iPhone 17 Pro Max 2TB', category: 'Smartphones', brand: 'Apple', price: '₦2,200,000', tag: 'New Arrival', image: '/images/iphone-17-pro-max.webp', specifications: { Storage: '2TB', Condition: 'UK Used' } },


  // ==========================================
  // SAMSUNG SMARTPHONES
  // ==========================================

  {
    id: 8,
    name: 'Samsung Galaxy S10',
    category: 'Smartphones',
    brand: 'Samsung',
    price: '₦190,000',
    tag: 'Popular',
    image: '/images/samsung-s10.jpg',
    specifications: {
      Display: '6.1-inch Dynamic AMOLED',
      Resolution: '3040 × 1440 pixels',
      Processor: 'Exynos 9820 / Snapdragon 855',
      RAM: '8GB',
      Storage: '128GB / 512GB',
      RearCamera: '12MP + 12MP + 16MP Triple Camera',
      FrontCamera: '10MP',
      Battery: '3400mAh',
      Network: '4G LTE',
      OperatingSystem: 'Android'
    }
  },

  {
    id: 9,
    name: 'Samsung Galaxy S21',
    category: 'Smartphones',
    brand: 'Samsung',
    price: '₦255,000',
    tag: 'Popular',
    image: '/images/samsung-s21.jpg',
    specifications: {
      Display: '6.2-inch Dynamic AMOLED 2X',
      Resolution: '2400 × 1080 pixels',
      RefreshRate: '120Hz',
      Processor: 'Exynos 2100 / Snapdragon 888',
      RAM: '8GB',
      Storage: '128GB / 256GB',
      RearCamera: '12MP + 64MP + 12MP Triple Camera',
      FrontCamera: '10MP',
      Battery: '4000mAh',
      Network: '5G',
      OperatingSystem: 'Android'
    }
  },

  {
    id: 10,
    name: 'Samsung Galaxy S24 Ultra',
    category: 'Smartphones',
    brand: 'Samsung',
    price: '₦900,000',
    tag: 'Featured',
    image: '/images/samsung-s24-ultra.jpg',
    specifications: {
      Display: '6.8-inch Dynamic AMOLED 2X',
      Resolution: '3120 × 1440 pixels',
      RefreshRate: '120Hz',
      Processor: 'Snapdragon 8 Gen 3 for Galaxy',
      RAM: '12GB',
      Storage: '256GB / 512GB / 1TB',
      RearCamera: '200MP + 50MP + 12MP + 10MP',
      FrontCamera: '12MP',
      Battery: '5000mAh',
      Network: '5G',
      SPen: 'Built-in S Pen',
      WaterResistance: 'IP68',
      OperatingSystem: 'Android'
    }
  },

  {
    id: 11,
    name: 'Samsung Galaxy A57 5G',
    category: 'Smartphones',
    brand: 'Samsung',
    price: '₦800,000',
    tag: 'New Arrival',
    image: '/images/samsung-a57.jpg',
    specifications: {
      Model: 'Confirm exact Samsung model',
      Display: 'Confirm model-specific display',
      Processor: 'Confirm model-specific processor',
      RAM: 'Confirm available RAM',
      Storage: 'Confirm available storage',
      RearCamera: 'Confirm camera configuration',
      FrontCamera: 'Confirm front camera',
      Network: '5G listing; confirm exact model'
    }
  },

  // ==========================================
  // GOOGLE SMARTPHONES
  // ==========================================

  {
    id: 12,
    name: 'Google Pixel 7',
    category: 'Smartphones',
    brand: 'Google',
    price: '₦315,000',
    tag: 'Popular',
    image: '/images/google-pixel-7.webp',
    specifications: {
      Display: '6.3-inch AMOLED',
      Resolution: '2400 × 1080 pixels',
      RefreshRate: '90Hz',
      Processor: 'Google Tensor G2',
      RAM: '8GB',
      Storage: '128GB / 256GB',
      RearCamera: '50MP Main + 12MP Ultra Wide',
      FrontCamera: '10.8MP',
      Battery: '4355mAh',
      Network: '5G',
      WaterResistance: 'IP68',
      OperatingSystem: 'Android'
    }
  },

  // ==========================================
  // SMARTWATCHES
  // ==========================================

  {
    id: 13,
    name: 'Samsung Galaxy Watch Ultra 2',
    category: 'Smartwatches',
    brand: 'Samsung',
    price: 'Price on request',
    tag: 'Featured',
    image: '/images/samsung-watch.jpg',
    specifications: {
      Model: 'Confirm exact Watch Ultra generation',
      Display: 'Confirm model-specific display',
      Processor: 'Confirm chipset',
      RAM: 'Confirm RAM',
      Storage: 'Confirm storage',
      Connectivity: 'Confirm Bluetooth / LTE configuration',
      Sensors: 'Health and fitness sensors',
      WaterResistance: 'Confirm official rating',
      OperatingSystem: 'Wear OS'
    }
  },

  // ==========================================
  // SMART GLASSES
  // ==========================================

  {
    id: 14,
    name: 'Ray-Ban Meta Smart Glasses Gen 2',
    category: 'Smart Glasses',
    brand: 'Ray-Ban Meta',
    price: '₦1,050,000',
    tag: 'Trending',
    image: '/images/ray-ban-meta-glasses.webp',
    specifications: {
      Camera: '12MP Ultra-Wide Camera',
      Video: 'Up to 3K Ultra HD at 30fps',
      Storage: '32GB Flash Storage',
      Battery: 'Up to 8 hours',
      ChargingCase: 'Up to 48 additional hours',
      Microphones: '5-Microphone Array',
      Audio: 'Open-Ear Speakers',
      Connectivity: 'Wi-Fi 6',
      Bluetooth: 'Bluetooth 5.3',
      Compatibility: 'Android and iOS'
    }
  },

  // ==========================================
  // LAPTOPS
  // ==========================================

  {
    id: 15,
    name: 'Lenovo V15 G4 IRU',
    category: 'Laptops',
    brand: 'Lenovo',
    price: 'Price on request',
    tag: 'Popular',
    image: '/images/lenovo-laptop.webp',
    specifications: {
      Display: '15.6-inch Full HD (1920 × 1080) IPS anti-glare display',
      Processor: '13th Gen Intel Core i5',
      RAM: '8GB DDR4-3200',
      Storage: '512GB M.2 PCIe NVMe SSD',
      Graphics: 'Integrated Intel UHD Graphics',
      OperatingSystem: 'Windows 11 (configuration dependent)',
      Connectivity: 'Wi-Fi 6, Bluetooth 5.2, Ethernet',
      Ports: 'USB-A, USB-C, HDMI, RJ-45, 3.5mm audio jack',
      Camera: '720p HD webcam with privacy shutter',
      Audio: 'Stereo speakers with Dolby Audio',
      Keyboard: 'Full-size keyboard with numeric keypad',
      Weight: 'Starting at approximately 1.65kg'
    }
  },

  {
    id: 16,
    name: 'Dell Laptops',
    category: 'Laptops',
    brand: 'Dell',
    price: 'Price on request',
    tag: 'Featured',
    image: '/images/dell-laptops.jpg',
    specifications: {
      Model: 'Confirm Dell model',
      Display: 'Confirm screen size and resolution',
      Processor: 'Confirm Intel / AMD processor',
      RAM: 'Confirm installed RAM',
      Storage: 'Confirm SSD / HDD capacity',
      Graphics: 'Confirm graphics hardware',
      OperatingSystem: 'Confirm operating system'
    }
  },

  // ==========================================
  // DRONES
  // ==========================================

  {
    id: 18,
    name: 'Porodo Drones',
    category: 'Drones',
    brand: 'Porodo',
    price: 'Price on request',
    tag: 'Popular',
    image: '/images/porado-drone.jpg'
  },

  // ==========================================
  // ADDITIONAL SAMSUNG SMARTPHONES
  // ==========================================

  {
    id: 22,
    name: 'Samsung Galaxy S23 Ultra',
    category: 'Smartphones',
    brand: 'Samsung',
    price: '₦570,000',
    tag: 'Popular',
    image: '/images/samsung-s23.webp',
    specifications: {
      Display: '6.8-inch Dynamic AMOLED 2X',
      Resolution: '3088 × 1440 pixels',
      RefreshRate: '120Hz',
      Processor: 'Snapdragon 8 Gen 2 for Galaxy',
      RAM: '8GB / 12GB',
      Storage: '256GB / 512GB / 1TB',
      RearCamera: '200MP + 10MP + 12MP + 10MP',
      FrontCamera: '12MP',
      Battery: '5000mAh',
      Network: '5G',
      SPen: 'Built-in S Pen',
      WaterResistance: 'IP68',
      OperatingSystem: 'Android'
    }
  },

  {
    id: 23,
    name: 'Samsung Galaxy S25 Ultra',
    category: 'Smartphones',
    brand: 'Samsung',
    price: '₦1,160,000',
    tag: 'Featured',
    image: '/images/samsung-s25-ultra.webp',
    specifications: {
      Display: '6.9-inch Dynamic AMOLED 2X',
      Resolution: '3120 × 1440 pixels',
      RefreshRate: '120Hz',
      Processor: 'Snapdragon 8 Elite for Galaxy',
      RAM: '12GB',
      Storage: '256GB / 512GB / 1TB',
      RearCamera: '200MP + 50MP + 50MP + 10MP',
      FrontCamera: '12MP',
      Battery: '5000mAh',
      Network: '5G',
      SPen: 'Built-in S Pen',
      WaterResistance: 'IP68',
      OperatingSystem: 'Android'
    }
  },

  // ==========================================
  // ADDITIONAL GOOGLE SMARTPHONES
  // ==========================================

  {
    id: 24,
    name: 'Google Pixel 9 Pro',
    category: 'Smartphones',
    brand: 'Google',
    price: 'Price on request',
    tag: 'New Arrival',
    image: '/images/google-pixel-9-pro.jpg',
    specifications: {
      Display: '6.3-inch LTPO OLED',
      Resolution: '2856 × 1280 pixels',
      RefreshRate: 'Up to 120Hz',
      Processor: 'Google Tensor G4',
      RAM: '16GB',
      Storage: '128GB / 256GB / 512GB / 1TB',
      RearCamera: '50MP + 48MP + 48MP Triple Camera',
      FrontCamera: '42MP',
      Battery: '4700mAh',
      Network: '5G',
      WaterResistance: 'IP68',
      OperatingSystem: 'Android'
    }
  },

  // ==========================================
  // SAMSUNG FOLDABLE SMARTPHONES
  // ==========================================

  {
    id: 25,
    name: 'Samsung Galaxy Z Fold7',
    category: 'Smartphones',
    brand: 'Samsung',
    price: 'Price on request',
    tag: 'Featured',
    image: '/images/samsung-z-fold-7.webp',
    specifications: {
      MainDisplay: '8.0-inch Dynamic AMOLED 2X',
      CoverDisplay: '6.5-inch Dynamic AMOLED 2X',
      RefreshRate: 'Up to 120Hz',
      Processor: 'Snapdragon 8 Elite for Galaxy',
      RAM: '12GB',
      Storage: '256GB / 512GB / 1TB',
      RearCamera: '200MP + 12MP + 10MP',
      FrontCamera: '10MP + 10MP',
      Battery: '4400mAh',
      Network: '5G',
      WaterResistance: 'IP48',
      OperatingSystem: 'Android'
    }
  },

  // ==========================================
  // INFINIX SMARTPHONES
  // ==========================================

  {
    id: 26,
    name: 'Infinix SMART 20',
    category: 'Smartphones',
    brand: 'Infinix',
    price: '₦171,900',
    tag: 'Affordable',
    image: '/images/infinix-smart-20.jpg',
    specifications: {
      Display: '6.78-inch HD+ LCD',
      RefreshRate: '120Hz',
      Processor: 'MediaTek Helio G81 Ultimate',
      RAM: '4GB',
      Storage: '64GB / 128GB',
      RearCamera: '8MP',
      FrontCamera: '8MP',
      Battery: '5200mAh',
      Network: '4G LTE',
      OperatingSystem: 'Android'
    }
  },

  {
    id: 27,
    name: 'Infinix HOT 70',
    category: 'Smartphones',
    brand: 'Infinix',
    price: '₦257,500',
    tag: 'Popular',
    image: '/images/infinix-hot-70.jpg',
    specifications: {
      Model: 'Infinix HOT 70 (X6895B / X6895)',
      Display: '6.78-inch IPS LCD, 720 x 1576, 120Hz, up to 700 nits',
      Processor: 'MediaTek Helio G100 Ultimate (6nm, Octa-core)',
      RAM: '4GB / 6GB / 8GB LPDDR4X (with Extended RAM)',
      Storage: '128GB / 256GB UFS 2.2 (microSD expandable)',
      RearCamera: '50MP main (f/1.85, AF, dual flash)',
      FrontCamera: '8MP (f/2.0, FF, dual flash)',
      Battery: '6,000mAh, 45W wired charging',
      Network: '4G LTE / 3G / 2G (Dual Nano-SIM)'
    }
  },

  {
    id: 28,
    name: 'Infinix HOT 70 Pro',
    category: 'Smartphones',
    brand: 'Infinix',
    price: '₦399,000',
    tag: 'Featured',
    image: '/images/infinix-hot-70-pro.jpg',
    specifications: {
      Model: 'Infinix HOT 70 Pro / HOT 70 Pro 5G+ (X6896)',
      Display: '6.76-inch IPS/LTPS LCD, 1080 x 2344 (FHD+), 144Hz, up to 950 nits (HBM)',
      Processor: 'MediaTek Dimensity 7100 5G (6nm, Octa-core)',
      RAM: '6GB / 8GB LPDDR4X (with Extended RAM)',
      Storage: '128GB / 256GB UFS 2.2 (dedicated microSDXC slot)',
      RearCamera: '50MP main (Sony IMX882, f/1.8, PDAF, dual flash) + auxiliary lens',
      FrontCamera: '8MP (f/2.0, wide)',
      Battery: '6,000mAh (5,600mAh in EU), 45W wired, 10W reverse wired, bypass charging',
      Network: '5G (SA/NSA) / 4G LTE / 3G / 2G (Dual Nano-SIM)'
    }
  },

  {
    id: 29,
    name: 'Infinix NOTE 60 Pro',
    category: 'Smartphones',
    brand: 'Infinix',
    price: '₦598,600',
    tag: 'Featured',
    image: '/images/infinix-note-60-pro.jpg',
    specifications: {
      Display: '6.78-inch 1.5K AMOLED',
      RefreshRate: 'Up to 144Hz',
      Processor: 'Qualcomm Snapdragon 7s Gen 4',
      RAM: '8GB / 12GB',
      ExtendedRAM: 'Up to 12GB additional virtual RAM',
      Storage: '256GB',
      RearCamera: '50MP OIS + 8MP Ultra Wide',
      FrontCamera: '13MP',
      Battery: '6500mAh',
      Charging: '90W Wired / 30W Wireless',
      Network: '5G',
      OperatingSystem: 'Android'
    }
  },

  {
    id: 30,
    name: 'Infinix NOTE Edge',
    category: 'Smartphones',
    brand: 'Infinix',
    price: '₦458,300',
    tag: 'New Arrival',
    image: '/images/infinix-note-edge.jpg',
    specifications: {
      Model: 'Infinix NOTE Edge (X6887)',
      Display: '6.78-inch 3D-curved LTPS AMOLED, 1208 x 2644 (1.5K), 120Hz, up to 4,500 nits peak',
      Processor: 'MediaTek Dimensity 7100 5G (6nm, Octa-core)',
      RAM: '8GB LPDDR5X (+8GB Extended RAM)',
      Storage: '128GB / 256GB UFS 2.2 (no microSD slot)',
      RearCamera: '50MP main (f/1.8, PDAF, dual-LED flash)',
      FrontCamera: '13MP (f/2.2, 82° FOV)',
      Battery: '6,500mAh (6,150mAh in select regions), 45W wired, 10W reverse wired, bypass charging',
      Network: '5.5G / 5G (SA/NSA) / 4.5G / 4G LTE / 3G / 2G (Dual Nano-SIM)'
    }
  },

  {
    id: 31,
    name: 'Infinix HOT 60 Pro',
    category: 'Smartphones',
    brand: 'Infinix',
    price: 'Price on request',
    tag: 'Popular',
    image: '/images/infinix-hot-60-pro.jpg',
    specifications: {
      Display: '6.78-inch 1.5K AMOLED',
      RefreshRate: 'Up to 144Hz',
      Processor: 'MediaTek Helio G200',
      RAM: '8GB',
      ExtendedRAM: 'Up to 8GB additional virtual RAM',
      Storage: '128GB / 256GB',
      RearCamera: '50MP',
      FrontCamera: '13MP',
      Battery: '5160mAh',
      Charging: '45W Fast Charging',
      Network: '4G LTE',
      OperatingSystem: 'Android'
    }
  },

  // ==========================================
  // TECNO SMARTPHONES
  // ==========================================

  {
    id: 32,
    name: 'Tecno POP 10',
    category: 'Smartphones',
    brand: 'Tecno',
    price: '₦105,500',
    tag: 'Affordable',
    image: '/images/tecno-pop-10.jpg',
    specifications: {
      Display: '6.67-inch IPS LCD (listed as 6.6-inch on select retail sheets), 720 x 1600 (HD+), 120Hz',
      Processor: 'Unisoc T7250 (12nm, Octa-core)',
      RAM: '3GB / 4GB (with Extended RAM)',
      Storage: '64GB / 128GB / 256GB (dedicated microSDXC slot)',
      RearCamera: '13MP main (AF, dual-LED flash) + auxiliary lens',
      FrontCamera: '8MP (FF, dual-LED flash)',
      Battery: '5,000mAh, 15W wired charging (10W adapter included in select boxes)',
      Network: '4.5G / 4G LTE / 3G / 2G (Dual Nano-SIM)'
    }
  },

  {
    id: 33,
    name: 'Tecno POP 20',
    category: 'Smartphones',
    brand: 'Tecno',
    price: '₦165,000',
    tag: 'Popular',
    image: '/images/tecno-pop-20.jpg',
    specifications: {
      Display: '6.75-inch HD+ Display',
      RefreshRate: '120Hz',
      Processor: 'Unisoc T7250',
      RAM: '4GB',
      Storage: '64GB / 128GB',
      RearCamera: '13MP',
      FrontCamera: '8MP',
      Battery: '5000mAh',
      Network: '4G LTE',
      OperatingSystem: 'Android'
    }
  },

  {
    id: 34,
    name: 'Tecno Spark 40',
    category: 'Smartphones',
    brand: 'Tecno',
    price: '₦195,000',
    tag: 'Popular',
    image: '/images/tecno-spark-40.jpg',
    specifications: {
      Display: '6.67-inch HD+ IPS LCD (720 x 1600)',
      RefreshRate: '120Hz',
      Processor: 'MediaTek Helio G81 (12nm, Octa-core; Helio G91 on NFC variants)',
      RAM: '4GB / 6GB / 8GB LPDDR4X (with Extended RAM)',
      Storage: '128GB / 256GB (microSDXC expandable)',
      RearCamera: '50MP main (PDAF, dual-LED flash) + auxiliary lens',
      FrontCamera: '8MP (dual-LED flash)',
      Battery: '5,200mAh',
      Charging: '45W Fast Charging (wired)',
      Network: '4G LTE / 3G / 2G (Dual Nano-SIM)',
      OperatingSystem: 'Android 15 (HiOS 15 / 15.1)'
    }
  },

  {
    id: 35,
    name: 'Tecno Spark 50',
    category: 'Smartphones',
    brand: 'Tecno',
    price: '₦214,600',
    tag: 'New Arrival',
    image: '/images/tecno-spark-50.jpg',
    specifications: {
      Display: '6.78-inch HD+ Display',
      RefreshRate: '120Hz',
      Processor: 'MediaTek Helio G81',
      RAM: '8GB / 12GB / 16GB physical options vary by configuration',
      ExtendedRAM: 'Virtual RAM depends on variant',
      Storage: '128GB / 256GB',
      RearCamera: '50MP',
      FrontCamera: '8MP',
      Battery: '6700mAh',
      Charging: '18W Fast Charging',
      Network: '4G LTE',
      OperatingSystem: 'Android 16'
    }
  },

  {
    id: 36,
    name: 'Tecno Spark 50 Pro',
    category: 'Smartphones',
    brand: 'Tecno',
    price: '₦334,800',
    tag: 'Featured',
    image: '/images/tecno-spark-50-pro.jpg',
    specifications: {
      Display: '6.78-inch HD+ Display',
      RefreshRate: '120Hz',
      Processor: 'MediaTek Helio G100 Ultimate',
      RAM: '8GB / 12GB physical options vary by configuration',
      ExtendedRAM: 'Up to 16GB additional virtual RAM',
      Storage: '128GB / 256GB',
      RearCamera: '50MP Sony LYTIA 600',
      FrontCamera: '8MP',
      Battery: '5600mAh',
      Charging: '60W Fast Charging',
      Network: '4G LTE',
      OperatingSystem: 'Android 16'
    }
  },

  {
    id: 37,
    name: 'Tecno Camon 50',
    category: 'Smartphones',
    brand: 'Tecno',
    price: '₦447,600',
    tag: 'Featured',
    image: '/images/tecno-camon-50.jpg',
    specifications: {
      Display: '6.78-inch 1.5K AMOLED',
      RefreshRate: '144Hz',
      Processor: 'MediaTek Helio G200 Ultimate',
      RAM: '8GB / 12GB',
      ExtendedRAM: 'Up to 12GB additional virtual RAM',
      Storage: '128GB / 256GB',
      RearCamera: '50MP OIS + 8MP Ultra Wide',
      FrontCamera: '32MP',
      Battery: '6150mAh',
      Charging: '45W Fast Charging',
      Network: '4G LTE',
      OperatingSystem: 'HiOS 16'
    }
  },

  {
    id: 38,
    name: 'Tecno Camon 50 Pro',
    category: 'Smartphones',
    brand: 'Tecno',
    price: '₦499,230',
    tag: 'Popular',
    image: '/images/tecno-camon-50-pro.jpg',
    specifications: {
      Display: '6.78-inch Curved 1.5K AMOLED',
      RefreshRate: '144Hz',
      Processor: 'MediaTek Helio G200 Ultimate',
      RAM: '8GB',
      ExtendedRAM: '8GB additional virtual RAM',
      Storage: '256GB',
      RearCamera: '50MP OIS + 50MP 3X Telephoto + 8MP Ultra Wide',
      FrontCamera: '32MP',
      Battery: '6150mAh',
      Charging: '45W Fast Charging',
      Network: '4G LTE',
      OperatingSystem: 'HiOS 16'
    }
  },

  {
    id: 39,
    name: 'Tecno Phantom V Flip2',
    category: 'Smartphones',
    brand: 'Tecno',
    price: '₦750,000',
    tag: 'Trending',
    image: '/images/tecno-phantom-v-flip-2.jpg',
    specifications: {
      MainDisplay: '6.9-inch AMOLED',
      CoverDisplay: '3.64-inch AMOLED',
      RefreshRate: 'Up to 120Hz',
      Processor: 'MediaTek Dimensity 8020',
      RAM: '8GB',
      ExtendedRAM: '8GB additional virtual RAM',
      Storage: '256GB',
      RearCamera: '50MP Main + 50MP Ultra Wide',
      FrontCamera: '32MP',
      Battery: '4720mAh',
      Charging: '70W Fast Charging',
      Network: '5G',
      OperatingSystem: 'Android'
    }
  },

  // ==========================================
  // OPPO SMARTPHONES
  // ==========================================

  {
    id: 40,
    name: 'OPPO A6c',
    category: 'Smartphones',
    brand: 'OPPO',
    price: '₦220,300',
    tag: 'Affordable',
    image: '/images/oppo-a6c.jpg',
    specifications: {
      Display: '6.75-inch LCD',
      RefreshRate: '120Hz',
      Processor: 'Unisoc T7250',
      RAM: '4GB',
      Storage: '64GB / 128GB',
      RearCamera: '13MP',
      FrontCamera: '5MP',
      Battery: '7000mAh',
      Network: '4G LTE',
      OperatingSystem: 'Android'
    }
  },

  {
    id: 41,
    name: 'OPPO A6',
    category: 'Smartphones',
    brand: 'OPPO',
    price: '₦327,999',
    tag: 'Popular',
    image: '/images/oppo-a6.jpg',
    specifications: {
      Display: '6.75-inch HD+ IPS LCD (720 x 1570)',
      RefreshRate: '120Hz',
      Processor: 'Qualcomm Snapdragon 685 (6nm, Octa-core)',
      RAM: '8GB LPDDR4X (4GB / 6GB / 8GB globally; 8GB stocked in Nigeria)',
      Storage: '256GB UFS 2.2 (128GB / 256GB globally; 256GB stocked in Nigeria, microSDXC expandable)',
      RearCamera: '50MP wide (f/1.8, AF) + 2MP monochrome (f/2.4)',
      FrontCamera: '8MP (f/2.0)',
      Battery: '7,000mAh (45W SUPERVOOC wired charging)',
      Network: '4G LTE / 3G / 2G (Dual Nano-SIM)',
      OperatingSystem: 'Android 15 (ColorOS 15.0)'
    }
  },

  {
    id: 42,
    name: 'OPPO A6x',
    category: 'Smartphones',
    brand: 'OPPO',
    price: '₦283,799',
    tag: 'Popular',
    image: '/images/oppo-a6x.jpg',
    specifications: {
      Display: '6.75-inch HD+ IPS LCD (720 x 1570, up to 1,125 nits HBM)',
      RefreshRate: '120Hz',
      Processor: 'Qualcomm Snapdragon 685 (6nm, Octa-core)',
      RAM: '4GB LPDDR4X (4GB / 6GB / 8GB globally; 4GB stocked in Nigeria)',
      Storage: '64GB / 128GB / 256GB UFS 2.2 (microSDXC expandable)',
      RearCamera: '13MP wide (f/2.2, AF) + QVGA monochrome',
      FrontCamera: '5MP (f/2.2)',
      Battery: '6,500mAh (5W reverse wired charging)',
      Network: '4G LTE / 3G / 2G (Dual Nano-SIM)',
      OperatingSystem: 'Android 15 (ColorOS 15.0)'
    }
  },

  {
    id: 43,
    name: 'OPPO Reno 15F 5G',
    category: 'Smartphones',
    brand: 'OPPO',
    price: '₦718,999',
    tag: 'New Arrival',
    image: '/images/oppo-reno.jpg',
    specifications: {
      Display: '6.57-inch FHD+ AMOLED (1080 x 2372, 120Hz, up to 1,400 nits HBM)',
      Processor: 'Qualcomm Snapdragon 6 Gen 1 (4nm, Octa-core)',
      RAM: '12GB LPDDR4X (8GB / 12GB globally; 12GB stocked in Nigeria)',
      Storage: '512GB UFS 3.1 (128GB / 256GB / 512GB globally; 512GB stocked in Nigeria, microSDXC expandable)',
      RearCamera: '50MP wide (f/1.8, PDAF, OIS) + 8MP ultrawide (f/2.2, 112°) + 2MP macro (f/2.4)',
      FrontCamera: '50MP ultrawide (f/2.0, 100° FOV, AF)',
      Battery: '7,000mAh (80W SUPERVOOC wired charging, reverse wired)',
      Network: '5G (SA/NSA) / 4G LTE / 3G / 2G (Dual Nano-SIM)',
      OperatingSystem: 'Android 16 (ColorOS 16.0)'
    }
  },

  // ==========================================
  // XIAOMI / REDMI SMARTPHONES
  // ==========================================

  {
    id: 44,
    name: 'Xiaomi Redmi 15C',
    category: 'Smartphones',
    brand: 'Xiaomi',
    price: '₦208,000',
    tag: 'Affordable',
    image: '/images/xiaomi-redmi-15c.jpg',
    specifications: {
      Display: '6.9-inch HD+ Dot Drop Display',
      RefreshRate: '120Hz',
      Processor: 'MediaTek Helio G81-Ultra',
      RAM: '4GB / 6GB / 8GB',
      ExtendedRAM: 'Virtual RAM supported',
      Storage: '128GB / 256GB',
      RearCamera: '50MP Main Camera',
      FrontCamera: '8MP',
      Battery: '6000mAh',
      Charging: '33W Fast Charging',
      Network: '4G LTE',
      WaterResistance: 'IP64',
      OperatingSystem: 'Xiaomi HyperOS'
    }
  },

  {
    id: 45,
    name: 'Xiaomi Redmi 15',
    category: 'Smartphones',
    brand: 'Xiaomi',
    price: '₦339,999',
    tag: 'Popular',
    image: '/images/xiaomi-redmi-15.jpg',
    specifications: {
      Display: '6.9-inch FHD+ Display',
      RefreshRate: 'Up to 144Hz',
      Processor: 'Qualcomm Snapdragon 685',
      RAM: '6GB / 8GB',
      Storage: '128GB / 256GB',
      RearCamera: '50MP Main Camera',
      FrontCamera: '8MP',
      Battery: '7000mAh',
      Charging: '33W Fast Charging',
      Network: '4G LTE',
      WaterResistance: 'IP64',
      OperatingSystem: 'Xiaomi HyperOS'
    }
  },

  {
    id: 46,
    name: 'Xiaomi Redmi Note 15',
    category: 'Smartphones',
    brand: 'Xiaomi',
    price: '₦316,900',
    tag: 'Featured',
    image: '/images/xiaomi-redmi-note-15.webp',
    specifications: {
      Display: '6.77-inch FHD+ AMOLED (2392 x 1080, up to 3,200 nits peak)',
      RefreshRate: '120Hz',
      Processor: 'MediaTek Helio G100-Ultra (6nm, Octa-core)',
      RAM: '6GB / 8GB LPDDR4X',
      Storage: '128GB / 256GB UFS 2.2 (expandable up to 2TB via hybrid microSD slot)',
      RearCamera: '108MP Main Camera (f/1.7, PDAF) + 2MP depth lens',
      FrontCamera: '20MP (f/2.2)',
      Battery: '6,000mAh (33W turbo wired charging, 18W reverse wired)',
      Network: '4G LTE / 3G / 2G (Hybrid Dual Nano-SIM)',
      OperatingSystem: 'Xiaomi HyperOS 2 (Android 15)'
    }
  },

  {
    id: 47,
    name: 'Xiaomi Redmi Note 17',
    category: 'Smartphones',
    brand: 'Xiaomi',
    price: '₦402,700',
    tag: 'New Arrival',
    image: '/images/xiaomi-redmi-note-17.jpg',
    specifications: {
      Display: '6.99-inch FHD+ AMOLED',
      RefreshRate: '120Hz',
      Processor: 'Qualcomm Snapdragon 6s 4G Gen 2',
      RAM: '6GB / 8GB',
      Storage: '128GB / 256GB',
      RearCamera: '50MP Main Camera',
      FrontCamera: '16MP',
      Battery: '7700mAh',
      Charging: '45W Fast Charging',
      Network: '4G LTE',
      OperatingSystem: 'Xiaomi HyperOS'
    }
  },

  {
    id: 48,
    name: 'Xiaomi Redmi Note 17 Pro',
    category: 'Smartphones',
    brand: 'Xiaomi',
    price: '₦559,000',
    tag: 'Featured',
    image: '/images/xiaomi-redmi-note-17-pro.webp',
    specifications: {
      Display: '6.83-inch AMOLED',
      RefreshRate: '120Hz',
      Processor: 'Qualcomm Snapdragon 6s Gen 4',
      RAM: '8GB',
      Storage: '256GB / 512GB',
      RearCamera: '50MP OIS + 8MP Ultra Wide',
      FrontCamera: '16MP',
      Battery: '8340mAh',
      Network: '5G',
      OperatingSystem: 'Xiaomi HyperOS'
    }
  },

  // ==========================================
  // ITEL SMARTPHONES
  // ==========================================

  {
    id: 49,
    name: 'itel A Series',
    category: 'Smartphones',
    brand: 'itel',
    price: 'Price on request',
    tag: 'Affordable',
    image: '/images/itel-a-series.jpg',
    specifications: {
      Series: 'itel A Series',
      Display: 'Varies by model',
      Processor: 'Varies by model',
      RAM: 'Varies by model',
      Storage: 'Varies by model',
      Camera: 'Varies by model',
      Battery: 'Varies by model',
      Network: 'Varies by model'
    }
  },

  {
    id: 50,
    name: 'itel P Series',
    category: 'Smartphones',
    brand: 'itel',
    price: 'Price on request',
    tag: 'Popular',
    image: '/images/itel-p-series.jpg',
    specifications: {
      Series: 'itel P Series',
      Display: 'Varies by model',
      Processor: 'Varies by model',
      RAM: 'Varies by model',
      Storage: 'Varies by model',
      Camera: 'Varies by model',
      Battery: 'Varies by model',
      Network: 'Varies by model'
    }
  },

  {
    id: 51,
    name: 'itel S Series',
    category: 'Smartphones',
    brand: 'itel',
    price: 'Price on request',
    tag: 'Popular',
    image: '/images/itel-s-series.jpg',
    specifications: {
      Series: 'itel S Series',
      Display: 'Varies by model',
      Processor: 'Varies by model',
      RAM: 'Varies by model',
      Storage: 'Varies by model',
      Camera: 'Varies by model',
      Battery: 'Varies by model',
      Network: 'Varies by model'
    }
  }

];

export default products;