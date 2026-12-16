(() => {
  'use strict';

  const STORAGE_KEY = 'stock_system_v1';

  const PAGE_NAMES = {
    dashboard: 'Dashboard',
    inventory: 'Inventory',
    orders: 'Purchase Orders',
    received: 'Goods Received',
    usage: 'Department Usage',
    variance: 'Missing & Damaged',
    rooms: 'Rooms & Tables',
    reports: 'Reports',
    admin: 'Admin Access',
    pivot: 'Pivot Tables',
    powerbi: 'Power BI',
    query: 'Power Query'
  };

  function generate100Items() {
    const core = [
      { id: 'GS-001', name: 'Sparkling water', category: 'Beverages', unit: 'bottle', open: 80, received: 40, issued: 26, variance: 3, unitPrice: 1200, reorderLevel: 15 },
      { id: 'GS-002', name: 'Ground coffee', category: 'Pantry', unit: 'kg', open: 28, received: 10, issued: 15, variance: 0, unitPrice: 14500, reorderLevel: 8 },
      { id: 'GS-003', name: 'House red wine', category: 'Beverages', unit: 'bottle', open: 18, received: 0, issued: 13, variance: 0, unitPrice: 18000, reorderLevel: 8 },
      { id: 'GS-004', name: 'Olive oil', category: 'Pantry', unit: 'L', open: 16, received: 12, issued: 7, variance: 0, unitPrice: 11500, reorderLevel: 6 },
      { id: 'GS-005', name: 'Linen napkin', category: 'Supplies', unit: 'pc', open: 65, received: 20, issued: 16, variance: 0, unitPrice: 2400, reorderLevel: 20 }
    ];

    const catalog = [
      ['Still mineral water 500ml', 'Beverages', 'bottle', 800, 24],
      ['Tonic water', 'Beverages', 'bottle', 1500, 18],
      ['Ginger beer', 'Beverages', 'bottle', 1800, 14],
      ['Fresh orange juice', 'Beverages', 'L', 3500, 10],
      ['Pineapple juice', 'Beverages', 'L', 3200, 10],
      ['Craft lager', 'Beverages', 'bottle', 2200, 20],
      ['Single malt whisky', 'Beverages', 'bottle', 54000, 4],
      ['London dry gin', 'Beverages', 'bottle', 32000, 5],
      ['House white wine', 'Beverages', 'bottle', 17500, 8],
      ['Prosecco sparkling wine', 'Beverages', 'bottle', 26000, 6],
      ['Dark rum', 'Beverages', 'bottle', 28000, 4],
      ['Agave tequila', 'Beverages', 'bottle', 36000, 4],
      ['Espresso beans dark roast', 'Pantry', 'kg', 16500, 8],
      ['Decaf coffee beans', 'Pantry', 'kg', 17500, 4],
      ['Earl Grey tea bags', 'Pantry', 'box', 6800, 6],
      ['Rwandan green tea', 'Pantry', 'box', 5500, 8],
      ['Chamomile infusion', 'Pantry', 'box', 6200, 5],
      ['Raw cane sugar', 'Pantry', 'kg', 2400, 12],
      ['Wildflower honey', 'Pantry', 'kg', 9500, 5],
      ['Vanilla syrup', 'Pantry', 'bottle', 11000, 4],
      ['Caramel syrup', 'Pantry', 'bottle', 11000, 4],
      ['Hazelnut syrup', 'Pantry', 'bottle', 11500, 4],
      ['Whole fresh milk', 'Beverages', 'L', 1400, 15],
      ['Oat milk barista', 'Beverages', 'L', 4200, 8],
      ['Almond milk unsweetened', 'Beverages', 'L', 4500, 6],
      ['Heavy whipping cream', 'Kitchen', 'L', 6500, 6],
      ['Salted butter', 'Kitchen', 'kg', 9800, 5],
      ['Parmesan cheese', 'Kitchen', 'kg', 22000, 4],
      ['Mozzarella block', 'Kitchen', 'kg', 14500, 5],
      ['Cheddar aged', 'Kitchen', 'kg', 15500, 4],
      ['All-purpose wheat flour', 'Pantry', 'kg', 1900, 15],
      ['Arborio risotto rice', 'Pantry', 'kg', 5200, 6],
      ['Basmati rice', 'Pantry', 'kg', 3400, 10],
      ['Penne pasta', 'Pantry', 'pack', 2800, 10],
      ['Spaghetti bronze die', 'Pantry', 'pack', 2900, 10],
      ['Crushed tomatoes', 'Pantry', 'tin', 3600, 12],
      ['Balsamic vinegar', 'Pantry', 'bottle', 9200, 4],
      ['Dijon mustard', 'Pantry', 'jar', 5800, 4],
      ['Sea salt flakes', 'Pantry', 'kg', 4800, 4],
      ['Black peppercorns', 'Pantry', 'kg', 12000, 3],
      ['Paprika smoked', 'Pantry', 'kg', 11000, 3],
      ['Dried oregano', 'Pantry', 'pack', 3500, 4],
      ['Fresh basil bunches', 'Kitchen', 'pack', 1800, 6],
      ['Garlic bulbs', 'Kitchen', 'kg', 4200, 5],
      ['Red onions', 'Kitchen', 'kg', 1600, 10],
      ['Roma tomatoes', 'Kitchen', 'kg', 1900, 10],
      ['Fresh avocados', 'Kitchen', 'pc', 600, 20],
      ['Fresh limes', 'Kitchen', 'kg', 2800, 6],
      ['Fresh lemons', 'Kitchen', 'kg', 2900, 6],
      ['Chicken breast fillet', 'Kitchen', 'kg', 7800, 8],
      ['Beef tenderloin', 'Kitchen', 'kg', 13500, 6],
      ['Tilapia fresh fillet', 'Kitchen', 'kg', 9200, 6],
      ['Free-range eggs (tray 30)', 'Kitchen', 'pack', 5400, 8],
      ['Brioche burger buns', 'Kitchen', 'pack', 3800, 8],
      ['Sourdough loaves', 'Kitchen', 'pc', 3200, 6],
      ['Cooking sunflower oil', 'Kitchen', 'L', 4100, 10],
      ['Soy sauce light', 'Pantry', 'bottle', 4900, 5],
      ['Worcestershire sauce', 'Pantry', 'bottle', 5200, 4],
      ['Tabasco hot sauce', 'Pantry', 'bottle', 4600, 5],
      ['Tomato ketchup', 'Pantry', 'bottle', 3400, 8],
      ['Mayonnaise catering tub', 'Kitchen', 'L', 6800, 5],
      ['Takeaway coffee cups 12oz', 'Supplies', 'pack', 6500, 10],
      ['Takeaway cup lids', 'Supplies', 'pack', 3200, 10],
      ['Biodegradable straws', 'Supplies', 'box', 4500, 8],
      ['Kraft takeout bags', 'Supplies', 'pack', 5200, 8],
      ['Foil food containers', 'Supplies', 'pack', 7800, 6],
      ['Cling film commercial roll', 'Supplies', 'pc', 8900, 4],
      ['Aluminum foil heavy duty', 'Supplies', 'pc', 9500, 4],
      ['Parchment baking paper', 'Supplies', 'pc', 7200, 4],
      ['Paper cocktail napkins', 'Supplies', 'pack', 2600, 15],
      ['Thermal POS receipt rolls', 'Supplies', 'pack', 6000, 6],
      ['Wine glasses Bordeaux', 'Barware', 'pc', 4800, 12],
      ['Champagne flutes', 'Barware', 'pc', 4500, 12],
      ['Rocks whiskey glasses', 'Barware', 'pc', 3900, 12],
      ['Highball cocktail glasses', 'Barware', 'pc', 3600, 12],
      ['Espresso cups & saucers', 'Barware', 'pc', 5200, 10],
      ['Cappuccino mugs', 'Barware', 'pc', 5800, 10],
      ['Stainless cocktail shakers', 'Barware', 'pc', 14500, 3],
      ['Bar pour spouts', 'Barware', 'pack', 6400, 4],
      ['Jiggers double measure', 'Barware', 'pc', 4200, 4],
      ['Dinner plates porcelain 27cm', 'Barware', 'pc', 6900, 12],
      ['Side plates porcelain 20cm', 'Barware', 'pc', 4900, 12],
      ['Stainless dinner forks', 'Barware', 'pack', 12000, 5],
      ['Stainless dinner knives', 'Barware', 'pack', 13000, 5],
      ['Dishwasher detergent 5L', 'Housekeeping', 'L', 14500, 4],
      ['Rinse aid commercial 5L', 'Housekeeping', 'L', 13500, 4],
      ['Multi-surface sanitizer', 'Housekeeping', 'L', 6200, 6],
      ['Glass & mirror cleaner', 'Housekeeping', 'bottle', 3800, 6],
      ['Hand soap dispenser refill', 'Housekeeping', 'L', 5400, 6],
      ['Paper hand towels Z-fold', 'Housekeeping', 'pack', 4200, 12],
      ['Toilet tissue jumbo rolls', 'Housekeeping', 'pack', 8500, 8],
      ['Heavy duty trash bags 120L', 'Housekeeping', 'pack', 5600, 8],
      ['Microfiber bar cloths', 'Housekeeping', 'pack', 4800, 6],
      ['Nitrile kitchen gloves', 'Housekeeping', 'box', 7500, 6],
      ['Ice cubes food-grade 5kg', 'Beverages', 'pack', 2000, 10]
    ];

    const extra = catalog.map(([name, category, unit, unitPrice, reorderLevel], idx) => {
      const n = idx + 6;
      const open = 14 + ((n * 7) % 45);
      const received = (n % 4 === 0) ? 0 : 4 + ((n * 3) % 24);
      // Create a realistic distribution: mostly in stock, ~12 low stock, ~3 out of stock
      let issued = 3 + ((n * 5) % 20);
      let variance = n % 17 === 0 ? 2 : 0;
      if (n % 9 === 0) {
        issued = Math.max(0, open + received - Math.max(1, reorderLevel - 2));
      }
      if (n === 19 || n === 47 || n === 82) {
        issued = open + received;
        variance = 0;
      }
      if (open + received - issued - variance < 0) {
        issued = Math.max(0, open + received - variance);
      }
      return {
        id: `GS-${String(n).padStart(3, '0')}`,
        name,
        category,
        unit,
        open,
        received,
        issued,
        variance,
        unitPrice,
        reorderLevel
      };
    });

    return [...core, ...extra];
  }

  function createDefaultState(minimal = false) {
    const gorillaInventory = minimal
      ? generate100Items().slice(0, 5)
      : generate100Items();

    return {
      activeCompanyId: 'gorilla-sip',
      activeUserEmail: 'maya@gorillasip.rw',
      signedIn: false,
      companySelected: false,
      dateRange: { from: '2026-05-01', to: '2026-05-31' },
      companies: [
        {
          id: 'gorilla-sip',
          name: 'Gorilla sip',
          currency: 'RWF',
          inventory: gorillaInventory,
          orders: [
            {
              id: 'PO-0005',
              supplier: 'Rwanda Beverage Co.',
              orderDate: '2026-05-17',
              expectedDate: '2026-05-19',
              status: 'Awaiting delivery',
              items: [
                { itemId: 'GS-003', itemName: 'House red wine', qtyOrdered: 18, qtyReceived: 0, unitCost: 17500 },
                { itemId: 'GS-001', itemName: 'Sparkling water', qtyOrdered: 90, qtyReceived: 0, unitCost: 1150 }
              ]
            },
            {
              id: 'PO-0004',
              supplier: 'Kigali Coffee Works',
              orderDate: '2026-05-16',
              expectedDate: '2026-05-20',
              status: 'Confirmed',
              items: [
                { itemId: 'GS-002', itemName: 'Ground coffee', qtyOrdered: 20, qtyReceived: 0, unitCost: 14000 },
                { itemId: 'GS-004', itemName: 'Olive oil', qtyOrdered: 12, qtyReceived: 0, unitCost: 11000 }
              ]
            },
            {
              id: 'PO-0003',
              supplier: 'Hospitality Supply Ltd.',
              orderDate: '2026-05-15',
              expectedDate: '2026-05-21',
              status: 'Confirmed',
              items: [
                { itemId: 'GS-005', itemName: 'Linen napkin', qtyOrdered: 50, qtyReceived: 0, unitCost: 2300 }
              ]
            },
            {
              id: 'PO-0002',
              supplier: 'Nyarugenge Fresh Foods',
              orderDate: '2026-05-12',
              expectedDate: '2026-05-14',
              status: 'Partially received',
              items: [
                { itemId: 'GS-028', itemName: 'Whole fresh milk', qtyOrdered: 40, qtyReceived: 24, unitCost: 1350 }
              ]
            },
            {
              id: 'PO-0001',
              supplier: 'Rwanda Beverage Co.',
              orderDate: '2026-05-08',
              expectedDate: '2026-05-10',
              status: 'Received',
              items: [
                { itemId: 'GS-007', itemName: 'Tonic water', qtyOrdered: 48, qtyReceived: 48, unitCost: 1450 }
              ]
            }
          ],
          receipts: [
            {
              id: 'GRN-0008',
              poId: 'Direct',
              supplier: 'Rwanda Beverage Co.',
              receivedDate: '2026-05-17',
              notes: 'Morning chilled delivery',
              items: [{ itemId: 'GS-001', itemName: 'Sparkling water', qty: 40, unitCost: 1200 }]
            },
            {
              id: 'GRN-0007',
              poId: 'Direct',
              supplier: 'Kigali Coffee Works',
              receivedDate: '2026-05-15',
              notes: 'Roasted batch #44',
              items: [
                { itemId: 'GS-002', itemName: 'Ground coffee', qty: 10, unitCost: 14500 },
                { itemId: 'GS-004', itemName: 'Olive oil', qty: 12, unitCost: 11500 }
              ]
            }
          ],
          usageLogs: [
            { id: 'USG-004', date: '2026-05-18', department: 'Bar', itemId: 'GS-001', itemName: 'Sparkling water', qty: 16, unitCost: 1200, notes: 'Lunch & terrace service' },
            { id: 'USG-003', date: '2026-05-18', department: 'Bar', itemId: 'GS-003', itemName: 'House red wine', qty: 13, unitCost: 18000, notes: 'Evening wine pairing' },
            { id: 'USG-002', date: '2026-05-17', department: 'Kitchen', itemId: 'GS-002', itemName: 'Ground coffee', qty: 15, unitCost: 14500, notes: 'Espresso bar restock' },
            { id: 'USG-001', date: '2026-05-17', department: 'Service', itemId: 'GS-005', itemName: 'Linen napkin', qty: 16, unitCost: 2400, notes: 'Main dining setup' },
            { id: 'USG-000', date: '2026-05-16', department: 'Kitchen', itemId: 'GS-004', itemName: 'Olive oil', qty: 7, unitCost: 11500, notes: 'Prep kitchen' }
          ],
          variances: [
            { id: 'VAR-001', date: '2026-05-18', itemId: 'GS-001', itemName: 'Sparkling water', qty: 3, reason: 'Breakage', department: 'Bar', status: 'Open', unitCost: 1200, notes: 'Crate slipped during restocking' }
          ],
          rooms: [
            {
              id: 'RM-1',
              name: 'Main dining',
              icon: '☕',
              type: 'Dining',
              tables: [
                { id: 'T-01', label: 'T-01', seats: 4, status: 'Occupied' },
                { id: 'T-02', label: 'T-02', seats: 4, status: 'Available' },
                { id: 'T-03', label: 'T-03', seats: 6, status: 'Reserved' },
                { id: 'T-04', label: 'T-04', seats: 2, status: 'Available' }
              ]
            },
            {
              id: 'RM-2',
              name: 'Terrace',
              icon: '◫',
              type: 'Outdoor',
              tables: [
                { id: 'TR-01', label: 'TR-01', seats: 4, status: 'Available' },
                { id: 'TR-02', label: 'TR-02', seats: 4, status: 'Occupied' },
                { id: 'TR-03', label: 'TR-03', seats: 6, status: 'Cleaning' }
              ]
            },
            {
              id: 'RM-3',
              name: 'Bar',
              icon: '▥',
              type: 'Lounge',
              tables: [
                { id: 'B-01', label: 'Bar 1-4', seats: 4, status: 'Occupied' },
                { id: 'B-02', label: 'Bar 5-8', seats: 4, status: 'Available' },
                { id: 'B-03', label: 'Booth A', seats: 4, status: 'Reserved' }
              ]
            }
          ],
          users: [
            { id: 'USR-1', name: 'Maya Ellis', email: 'maya@gorillasip.rw', role: 'Administrator', status: 'Active', lastActive: 'Now' },
            { id: 'USR-2', name: 'Emmanuel K.', email: 'emmanuel@gorillasip.rw', role: 'Manager', status: 'Active', lastActive: 'Today' },
            { id: 'USR-3', name: 'Aline M.', email: 'aline@gorillasip.rw', role: 'Stock clerk', status: 'Active', lastActive: 'Yesterday' }
          ],
          movement7: [
            { label: 'Mon', received: 28, issued: 19 },
            { label: 'Tue', received: 38, issued: 24 },
            { label: 'Wed', received: 22, issued: 31 },
            { label: 'Thu', received: 42, issued: 25 },
            { label: 'Fri', received: 32, issued: 39 },
            { label: 'Sat', received: 19, issued: 16 },
            { label: 'Sun', received: 26, issued: 22 }
          ]
        },
        {
          id: 'kigali-bistro',
          name: 'Kigali Bistro',
          currency: 'RWF',
          inventory: [
            { id: 'KB-001', name: 'Arabica whole beans', category: 'Pantry', unit: 'kg', open: 22, received: 15, issued: 12, variance: 0, unitPrice: 16000, reorderLevel: 8 },
            { id: 'KB-002', name: 'Fresh milk', category: 'Beverages', unit: 'L', open: 40, received: 30, issued: 58, variance: 2, unitPrice: 1400, reorderLevel: 12 },
            { id: 'KB-003', name: 'Takeaway cups', category: 'Supplies', unit: 'pack', open: 35, received: 10, issued: 18, variance: 0, unitPrice: 4500, reorderLevel: 10 }
          ],
          orders: [
            {
              id: 'PO-0101',
              supplier: 'Nyarugenge Dairy',
              orderDate: '2026-05-17',
              expectedDate: '2026-05-19',
              status: 'Awaiting delivery',
              items: [{ itemId: 'KB-002', itemName: 'Fresh milk', qtyOrdered: 40, qtyReceived: 0, unitCost: 1350 }]
            }
          ],
          receipts: [
            {
              id: 'GRN-0101',
              poId: 'Direct',
              supplier: 'Rwanda Roasters',
              receivedDate: '2026-05-16',
              notes: 'Weekly coffee drop',
              items: [{ itemId: 'KB-001', itemName: 'Arabica whole beans', qty: 15, unitCost: 16000 }]
            }
          ],
          usageLogs: [
            { id: 'USG-101', date: '2026-05-18', department: 'Bar', itemId: 'KB-002', itemName: 'Fresh milk', qty: 24, unitCost: 1400, notes: 'Morning lattes' }
          ],
          variances: [
            { id: 'VAR-101', date: '2026-05-17', itemId: 'KB-002', itemName: 'Fresh milk', qty: 2, reason: 'Expired', department: 'Kitchen', status: 'Open', unitCost: 1400, notes: 'Past best-before date' }
          ],
          rooms: [
            {
              id: 'RM-10',
              name: 'Patio Lounge',
              icon: '☕',
              type: 'Outdoor',
              tables: [
                { id: 'P-01', label: 'P-01', seats: 4, status: 'Available' },
                { id: 'P-02', label: 'P-02', seats: 6, status: 'Occupied' }
              ]
            }
          ],
          users: [
            { id: 'USR-10', name: 'Maya Ellis', email: 'maya@gorillasip.rw', role: 'Administrator', status: 'Active', lastActive: 'Now' },
            { id: 'USR-11', name: 'Jean Paul R.', email: 'jp@kigalibistro.rw', role: 'Manager', status: 'Active', lastActive: 'Today' }
          ],
          movement7: [
            { label: 'Mon', received: 14, issued: 18 },
            { label: 'Tue', received: 20, issued: 22 },
            { label: 'Wed', received: 15, issued: 19 },
            { label: 'Thu', received: 25, issued: 21 },
            { label: 'Fri', received: 18, issued: 28 },
            { label: 'Sat', received: 12, issued: 15 },
            { label: 'Sun', received: 16, issued: 24 }
          ]
        }
      ]
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return createDefaultState(false);
      const parsed = JSON.parse(raw);
      if (!parsed || !Array.isArray(parsed.companies) || parsed.companies.length === 0) {
        return createDefaultState(false);
      }
      return parsed;
    } catch {
      return createDefaultState(false);
    }
  }

  let state = loadState();
  let activePage = 'dashboard';
  let activeReportKey = 'valuation';
  let activeBiTab = 'overview';
  let activeQueryKey = 'inventory';
  let querySteps = ['Source', 'Promoted headers', 'Changed type'];
  let queryCustomName = '';
  let toastTimer = null;
  let activeComboboxCleanup = null;

  const paginationState = {
    inventory: { page: 1, size: 10 },
    orders: { page: 1, size: 10 },
    receipts: { page: 1, size: 10 },
    usage: { page: 1, size: 10 },
    variance: { page: 1, size: 10 },
    admin: { page: 1, size: 10 },
    pivot: { page: 1, size: 10 },
    query: { page: 1, size: 10 }
  };

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  }

  function company() {
    return state.companies.find(c => c.id === state.activeCompanyId) || state.companies[0];
  }

  function currentUser() {
    const co = company();
    return co.users.find(u => u.email === state.activeUserEmail) || co.users[0];
  }

  // UTILITIES
  function esc(value) {
    return String(value ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function closingQty(item) {
    return Math.max(0, Number(item.open) + Number(item.received) - Number(item.issued) - Number(item.variance));
  }

  function closingValue(item) {
    return closingQty(item) * Number(item.unitPrice || 0);
  }

  function statusOf(item) {
    const close = closingQty(item);
    if (close <= 0) return 'out';
    if (close <= Number(item.reorderLevel ?? 8)) return 'low';
    return 'in';
  }

  function statusLabel(status) {
    if (status === 'out') return 'Out of stock';
    if (status === 'low') return 'Low stock';
    return 'In stock';
  }

  function formatRwf(amount, compact = false) {
    const num = Number(amount || 0);
    const cur = company().currency || 'RWF';
    if (compact) {
      if (num >= 1000000) return `${cur} ${(num / 1000000).toFixed(2)}M`;
      if (num >= 1000) return `${cur} ${(num / 1000).toFixed(1)}k`;
    }
    return `${cur} ${Math.round(num).toLocaleString('en-US')}`;
  }

  function formatDateDisplay(iso) {
    if (!iso) return '—';
    const d = new Date(`${iso}T00:00:00`);
    if (Number.isNaN(d.getTime())) return iso;
    return new Intl.DateTimeFormat('en', { day: 'numeric', month: 'short', year: 'numeric' }).format(d);
  }

  function todayIso() {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  }

  function orderTotal(order) {
    return (order.items || []).reduce((sum, line) => sum + Number(line.qtyOrdered) * Number(line.unitCost), 0);
  }

  function receiptTotal(receipt) {
    return (receipt.items || []).reduce((sum, line) => sum + Number(line.qty) * Number(line.unitCost), 0);
  }

  function inDateRange(isoDate) {
    if (!isoDate) return true;
    const { from, to } = state.dateRange || {};
    if (from && isoDate < from) return false;
    if (to && isoDate > to) return false;
    return true;
  }

  function notify(message) {
    const toast = document.getElementById('toast');
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2800);
  }

  function downloadCsv(filename, headers, rows) {
    const escapeCell = v => {
      const s = String(v ?? '');
      return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
    };
    const lines = [headers.map(escapeCell).join(','), ...rows.map(r => r.map(escapeCell).join(','))];
    const blob = new Blob([lines.join('\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    notify(`Exported ${filename}`);
  }

  // PAGINATION HELPER
  function paginateRows(rows, tableKey, containerId, onPageChange) {
    const st = paginationState[tableKey];
    const total = rows.length;
    const totalPages = Math.max(1, Math.ceil(total / st.size));
    if (st.page > totalPages) st.page = totalPages;
    if (st.page < 1) st.page = 1;

    const startIdx = (st.page - 1) * st.size;
    const slice = rows.slice(startIdx, startIdx + st.size);
    const container = document.getElementById(containerId);
    if (!container) return slice;

    if (total === 0) {
      container.hidden = true;
      container.innerHTML = '';
      return slice;
    }

    container.hidden = false;
    const fromNum = startIdx + 1;
    const toNum = Math.min(total, startIdx + slice.length);

    // Build smart page list with ellipsis
    const pageNums = [];
    for (let p = 1; p <= totalPages; p++) {
      if (p === 1 || p === totalPages || (p >= st.page - 1 && p <= st.page + 1)) {
        pageNums.push(p);
      } else if (pageNums[pageNums.length - 1] !== '...') {
        pageNums.push('...');
      }
    }

    container.innerHTML = `
      <div class="pagination-info">
        <span>Showing <strong>${fromNum}–${toNum}</strong> of <strong>${total}</strong></span>
        <label style="display:inline-flex;align-items:center;gap:6px">
          Rows:
          <select data-page-size="${tableKey}" aria-label="Rows per page">
            ${[10, 25, 50, 100].map(sz => `<option value="${sz}" ${st.size === sz ? 'selected' : ''}>${sz}</option>`).join('')}
          </select>
        </label>
      </div>
      <div class="pagination-controls">
        <button type="button" class="page-btn" data-goto-page="1" ${st.page === 1 ? 'disabled' : ''} title="First page">«</button>
        <button type="button" class="page-btn" data-goto-page="${st.page - 1}" ${st.page === 1 ? 'disabled' : ''}>Prev</button>
        ${pageNums
          .map(p =>
            p === '...'
              ? `<span class="page-ellipsis">…</span>`
              : `<button type="button" class="page-btn ${p === st.page ? 'active' : ''}" data-goto-page="${p}">${p}</button>`
          )
          .join('')}
        <button type="button" class="page-btn" data-goto-page="${st.page + 1}" ${st.page === totalPages ? 'disabled' : ''}>Next</button>
        <button type="button" class="page-btn" data-goto-page="${totalPages}" ${st.page === totalPages ? 'disabled' : ''} title="Last page">»</button>
      </div>
    `;

    container.querySelector('[data-page-size]').onchange = e => {
      st.size = Number(e.target.value);
      st.page = 1;
      onPageChange();
    };
    container.querySelectorAll('[data-goto-page]').forEach(btn => {
      btn.onclick = () => {
        const next = Number(btn.dataset.gotoPage);
        if (next >= 1 && next <= totalPages && next !== st.page) {
          st.page = next;
          onPageChange();
        }
      };
    });

    return slice;
  }

  // REUSABLE SEARCHABLE ITEM COMBOBOX (Search + Dropdown)
  function closeActiveCombobox() {
    if (typeof activeComboboxCleanup === 'function') {
      activeComboboxCleanup();
      activeComboboxCleanup = null;
    }
  }

  function mountItemCombobox(mountEl, { items, selectedId = null, name = 'itemId', onChange = null }) {
    const picked = items.find(i => i.id === selectedId) || items[0];
    if (!picked) {
      mountEl.innerHTML = `<div style="color:var(--muted);font-size:12px">No items available</div>`;
      return { getValue: () => '' };
    }

    let currentId = picked.id;
    mountEl.innerHTML = `
      <div class="combobox">
        <input type="hidden" name="${esc(name)}" value="${esc(currentId)}" />
        <button type="button" class="combobox-trigger" aria-haspopup="listbox" aria-expanded="false">
          <span class="combobox-value"></span>
          <span class="combobox-caret">▾</span>
        </button>
      </div>
    `;

    const hiddenInput = mountEl.querySelector('input[type="hidden"]');
    const trigger = mountEl.querySelector('.combobox-trigger');
    const valueSpan = mountEl.querySelector('.combobox-value');

    function updateTriggerLabel() {
      const item = items.find(i => i.id === currentId) || items[0];
      if (!item) return;
      const close = closingQty(item);
      valueSpan.innerHTML = `<strong>${esc(item.name)}</strong> <small>${esc(item.id)} · ${close} ${esc(item.unit)}</small>`;
      hiddenInput.value = item.id;
    }

    updateTriggerLabel();

    trigger.addEventListener('click', e => {
      e.stopPropagation();
      const alreadyOpen = trigger.getAttribute('aria-expanded') === 'true';
      closeActiveCombobox();
      if (alreadyOpen) return;

      trigger.setAttribute('aria-expanded', 'true');
      const menu = document.createElement('div');
      menu.className = 'combobox-menu';
      menu.setAttribute('role', 'listbox');
      menu.innerHTML = `
        <div class="combobox-search-wrap">
          <span style="color:var(--muted)">⌕</span>
          <input type="search" placeholder="Search by name, SKU, category, unit, status..." aria-label="Search items" />
        </div>
        <div class="combobox-list"></div>
      `;
      document.body.appendChild(menu);

      const searchInput = menu.querySelector('input');
      const listEl = menu.querySelector('.combobox-list');
      let highlightIdx = 0;
      let filtered = [...items];

      function positionMenu() {
        const rect = trigger.getBoundingClientRect();
        const vpH = window.visualViewport ? window.visualViewport.height : window.innerHeight;
        const vpW = window.visualViewport ? window.visualViewport.width : window.innerWidth;
        const width = Math.min(Math.max(rect.width, 280), vpW - 20);
        const left = Math.max(10, Math.min(rect.left, vpW - width - 10));
        const spaceBelow = vpH - rect.bottom - 12;
        const spaceAbove = rect.top - 12;
        menu.style.width = `${width}px`;
        menu.style.left = `${left}px`;
        if (spaceBelow < 230 && spaceAbove > spaceBelow) {
          menu.style.top = 'auto';
          menu.style.bottom = `${window.innerHeight - rect.top + 4}px`;
        } else {
          menu.style.bottom = 'auto';
          menu.style.top = `${rect.bottom + 4}px`;
        }
      }

      function renderOptions() {
        const q = searchInput.value.trim().toLowerCase();
        filtered = items.filter(it => {
          const st = statusLabel(statusOf(it));
          return `${it.name} ${it.id} ${it.category} ${it.unit} ${st}`.toLowerCase().includes(q);
        });
        if (highlightIdx >= filtered.length) highlightIdx = Math.max(0, filtered.length - 1);

        listEl.innerHTML =
          filtered
            .map((it, idx) => {
              const close = closingQty(it);
              const st = statusOf(it);
              return `<button type="button" role="option" class="combobox-option ${it.id === currentId ? 'selected' : ''} ${idx === highlightIdx ? 'active' : ''}" data-pick-id="${esc(it.id)}">
                <span class="combobox-option-meta">
                  <span>${esc(it.name)}</span>
                  <small>${esc(it.id)} · ${esc(it.category)} · ${formatRwf(it.unitPrice)}/${esc(it.unit)}</small>
                </span>
                <span class="status ${st}">${close} ${esc(it.unit)}</span>
              </button>`;
            })
            .join('') || `<div class="combobox-empty">No items match "${esc(searchInput.value)}"</div>`;

        listEl.querySelectorAll('[data-pick-id]').forEach(btn => {
          btn.onclick = () => selectItem(btn.dataset.pickId);
        });
      }

      function selectItem(id) {
        currentId = id;
        updateTriggerLabel();
        cleanup();
        if (typeof onChange === 'function') {
          const pickedItem = items.find(i => i.id === id);
          onChange(pickedItem);
        }
      }

      function onDocClick(ev) {
        if (!menu.contains(ev.target) && !trigger.contains(ev.target)) {
          cleanup();
        }
      }

      function cleanup() {
        menu.remove();
        trigger.setAttribute('aria-expanded', 'false');
        document.removeEventListener('click', onDocClick);
        window.removeEventListener('resize', positionMenu);
        if (window.visualViewport) window.visualViewport.removeEventListener('resize', positionMenu);
        if (activeComboboxCleanup === cleanup) activeComboboxCleanup = null;
      }

      activeComboboxCleanup = cleanup;
      positionMenu();
      renderOptions();
      searchInput.focus();

      searchInput.addEventListener('input', () => {
        highlightIdx = 0;
        renderOptions();
      });

      searchInput.addEventListener('keydown', ev => {
        if (ev.key === 'ArrowDown') {
          ev.preventDefault();
          if (filtered.length) highlightIdx = (highlightIdx + 1) % filtered.length;
          renderOptions();
          listEl.querySelector('.combobox-option.active')?.scrollIntoView({ block: 'nearest' });
        } else if (ev.key === 'ArrowUp') {
          ev.preventDefault();
          if (filtered.length) highlightIdx = (highlightIdx - 1 + filtered.length) % filtered.length;
          renderOptions();
          listEl.querySelector('.combobox-option.active')?.scrollIntoView({ block: 'nearest' });
        } else if (ev.key === 'Enter') {
          ev.preventDefault();
          if (filtered[highlightIdx]) selectItem(filtered[highlightIdx].id);
        } else if (ev.key === 'Escape') {
          ev.preventDefault();
          cleanup();
          trigger.focus();
        }
      });

      setTimeout(() => document.addEventListener('click', onDocClick), 0);
      window.addEventListener('resize', positionMenu);
      if (window.visualViewport) window.visualViewport.addEventListener('resize', positionMenu);
    });

    return {
      getValue: () => currentId
    };
  }

  // MODAL SYSTEM
  const modalBackdrop = document.getElementById('modalBackdrop');
  const modalDialog = document.getElementById('modalDialog');
  const modalTitle = document.getElementById('modalTitle');
  const modalBody = document.getElementById('modalBody');

  function openModal(title, html, { large = false, onMount = null } = {}) {
    closeActiveCombobox();
    modalTitle.textContent = title;
    modalBody.innerHTML = html;
    modalDialog.classList.toggle('modal-lg', Boolean(large));
    modalBackdrop.hidden = false;
    if (typeof onMount === 'function') onMount(modalBody);
    const firstInput = modalBody.querySelector('input:not([type="hidden"]), select, textarea, button');
    if (firstInput) firstInput.focus();
  }

  function closeModal() {
    closeActiveCombobox();
    modalBackdrop.hidden = true;
    modalBody.innerHTML = '';
  }

  document.getElementById('modalCloseBtn').addEventListener('click', closeModal);
  modalBackdrop.addEventListener('click', e => {
    if (e.target === modalBackdrop) closeModal();
  });

  // SIDEBAR, NAVIGATION & COMPANY SWITCHER
  const sidebar = document.getElementById('sidebar');
  const sidebarBackdrop = document.getElementById('sidebarBackdrop');
  const menuBtn = document.getElementById('menu');

  function setDrawer(open) {
    sidebar.classList.toggle('open', open);
    sidebarBackdrop.classList.toggle('open', open);
    menuBtn.setAttribute('aria-expanded', String(open));
  }

  menuBtn.addEventListener('click', () => setDrawer(!sidebar.classList.contains('open')));
  sidebarBackdrop.addEventListener('click', () => setDrawer(false));

  function openPage(id) {
    if (!PAGE_NAMES[id]) id = 'dashboard';
    activePage = id;
    document.querySelectorAll('.page').forEach(p => p.classList.toggle('active', p.id === id));
    document.querySelectorAll('.nav[data-page]').forEach(b => {
      const isMatch = b.dataset.page === id;
      b.classList.toggle('active', isMatch);
      if (isMatch) {
        const group = b.closest('.nav-group');
        if (group && !group.classList.contains('open')) {
          group.classList.add('open');
          group.querySelector('.nav-group-toggle')?.setAttribute('aria-expanded', 'true');
        }
      }
    });
    updateHeaderShell();
    renderPage(id);
    setDrawer(false);
    document.getElementById('mainScroll').scrollTo({ top: 0, behavior: 'smooth' });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  document.querySelectorAll('.nav-group-toggle').forEach(toggle => {
    toggle.addEventListener('click', () => {
      const group = toggle.closest('.nav-group');
      const isOpen = group.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(isOpen));
    });
  });

  document.querySelectorAll('.nav[data-page]').forEach(btn => {
    btn.addEventListener('click', () => openPage(btn.dataset.page));
  });

  document.addEventListener('click', e => {
    const targetBtn = e.target.closest('[data-page-target]');
    if (targetBtn) {
      e.preventDefault();
      openPage(targetBtn.dataset.pageTarget);
    }
  });

  // Company dropdown
  const companyBtn = document.getElementById('companyBtn');
  const companyDropdown = document.getElementById('companyDropdown');

  function renderCompanySwitcher() {
    const co = company();
    document.getElementById('activeCompanyName').textContent = co.name;
    companyDropdown.innerHTML =
      state.companies
        .map(
          c =>
            `<button type="button" class="company-option ${c.id === co.id ? 'active' : ''}" data-switch-co="${esc(c.id)}">
              <span>${esc(c.name)}</span>
              <span>${c.id === co.id ? '✓' : ''}</span>
            </button>`
        )
        .join('') +
      `<button type="button" class="company-option add-co" data-open-company-picker="true">⇄ Choose company screen</button>
       <button type="button" class="company-option add-co" data-add-co="true">＋ Add workspace</button>`;
  }

  companyBtn.addEventListener('click', e => {
    e.stopPropagation();
    const isOpen = companyDropdown.classList.toggle('open');
    companyBtn.setAttribute('aria-expanded', String(isOpen));
  });

  companyDropdown.addEventListener('click', e => {
    const opt = e.target.closest('[data-switch-co]');
    if (opt) {
      state.activeCompanyId = opt.dataset.switchCo;
      state.companySelected = true;
      state.activeUserEmail = company().users[0]?.email || state.activeUserEmail;
      Object.values(paginationState).forEach(p => (p.page = 1));
      saveState();
      companyDropdown.classList.remove('open');
      renderAll();
      notify(`Switched workspace to ${company().name}`);
      return;
    }
    if (e.target.closest('[data-open-company-picker]')) {
      companyDropdown.classList.remove('open');
      state.companySelected = false;
      saveState();
      renderAuthOverlay();
      return;
    }
    if (e.target.closest('[data-add-co]')) {
      companyDropdown.classList.remove('open');
      openAddCompanyModal();
    }
  });

  document.addEventListener('click', e => {
    if (!e.target.closest('.company-wrap')) {
      companyDropdown.classList.remove('open');
      companyBtn.setAttribute('aria-expanded', 'false');
    }
  });

  function openAddCompanyModal() {
    openModal(
      'Create new workspace',
      `<form id="addCoForm" class="form-grid">
        <label class="form-field full">Company / venue name
          <input name="name" required placeholder="e.g. Volcano Espresso" />
        </label>
        <label class="form-field">Currency
          <select name="currency">
            <option value="RWF">RWF</option>
            <option value="USD">USD</option>
            <option value="EUR">EUR</option>
          </select>
        </label>
        <label class="form-field">Initial sample item
          <input name="starterItem" placeholder="e.g. House blend coffee" value="House blend coffee" />
        </label>
        <div class="modal-foot form-field full">
          <button type="button" class="secondary" data-close-modal>Cancel</button>
          <button type="submit" class="primary">Create workspace</button>
        </div>
      </form>`,
      {
        onMount: root => {
          root.querySelector('[data-close-modal]').onclick = closeModal;
          root.querySelector('#addCoForm').onsubmit = e => {
            e.preventDefault();
            const fd = new FormData(e.target);
            const name = String(fd.get('name')).trim();
            if (!name) return;
            const id = `${name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${Date.now().toString().slice(-4)}`;
            const starter = String(fd.get('starterItem')).trim() || 'Starter stock item';
            state.companies.push({
              id,
              name,
              currency: String(fd.get('currency') || 'RWF'),
              inventory: [
                { id: 'IT-001', name: starter, category: 'General', unit: 'unit', open: 20, received: 0, issued: 0, variance: 0, unitPrice: 5000, reorderLevel: 5 }
              ],
              orders: [],
              receipts: [],
              usageLogs: [],
              variances: [],
              rooms: [{ id: 'RM-1', name: 'Main area', icon: '☕', type: 'Dining', tables: [{ id: 'T-1', label: 'T-01', seats: 4, status: 'Available' }] }],
              users: [{ id: 'USR-1', name: 'Maya Ellis', email: 'maya@gorillasip.rw', role: 'Administrator', status: 'Active', lastActive: 'Now' }],
              movement7: [
                { label: 'Mon', received: 10, issued: 6 },
                { label: 'Tue', received: 12, issued: 8 },
                { label: 'Wed', received: 8, issued: 9 },
                { label: 'Thu', received: 15, issued: 10 },
                { label: 'Fri', received: 14, issued: 12 },
                { label: 'Sat', received: 9, issued: 7 },
                { label: 'Sun', received: 11, issued: 8 }
              ]
            });
            state.activeCompanyId = id;
            state.companySelected = true;
            saveState();
            closeModal();
            renderAll();
            notify(`Workspace "${name}" created.`);
          };
        }
      }
    );
  }

  // HEADER SHELL & AUTH
  function updateHeaderShell() {
    const co = company();
    const user = currentUser();
    document.getElementById('crumb').innerHTML = `${esc(co.name)} <i>/</i> <strong>${esc(PAGE_NAMES[activePage])}</strong>`;
    document.getElementById('dateFrom').value = state.dateRange.from;
    document.getElementById('dateTo').value = state.dateRange.to;
    document.getElementById('period').textContent = `${formatDateDisplay(state.dateRange.from)} – ${formatDateDisplay(state.dateRange.to)} · ${co.currency}`;
    document.getElementById('signedInUser').textContent = user.name;
    document.getElementById('signedInRole').textContent = user.role;
    const initials = user.name
      .split(' ')
      .map(p => p[0])
      .join('')
      .slice(0, 2)
      .toUpperCase();
    document.getElementById('userMenuBtn').textContent = initials || 'ME';

    const lowCount = co.inventory.filter(i => statusOf(i) !== 'in').length;
    const openPoCount = co.orders.filter(o => ['Awaiting delivery', 'Confirmed', 'Partially received'].includes(o.status)).length;
    const lowBadge = document.getElementById('navLowBadge');
    const poBadge = document.getElementById('navPoBadge');
    lowBadge.hidden = lowCount === 0;
    lowBadge.textContent = String(lowCount);
    poBadge.hidden = openPoCount === 0;
    poBadge.textContent = String(openPoCount);
  }

  document.getElementById('applyRange').addEventListener('click', () => {
    const from = document.getElementById('dateFrom').value;
    const to = document.getElementById('dateTo').value;
    if (!from || !to) {
      notify('Choose both a From and To date.');
      return;
    }
    if (from > to) {
      notify('The From date must be before the To date.');
      return;
    }
    state.dateRange = { from, to };
    saveState();
    renderAll();
    notify(`Report range applied: ${formatDateDisplay(from)} – ${formatDateDisplay(to)}.`);
  });

  function renderAuthOverlay() {
    const overlay = document.getElementById('authOverlay');
    const stepLogin = document.getElementById('authStepLogin');
    const stepCompany = document.getElementById('authStepCompany');
    const isFullyReady = Boolean(state.signedIn && state.companySelected);
    overlay.hidden = isFullyReady;
    if (isFullyReady) return;

    if (!state.signedIn) {
      stepLogin.hidden = false;
      stepCompany.hidden = true;
      const allUsers = [];
      const seenEmails = new Set();
      state.companies.forEach(c => {
        (c.users || []).forEach(u => {
          if (!seenEmails.has(u.email.toLowerCase())) {
            seenEmails.add(u.email.toLowerCase());
            allUsers.push(u);
          }
        });
      });
      document.getElementById('quickUserButtons').innerHTML = allUsers
        .map(
          u =>
            `<button type="button" class="mini-btn primary-lite" data-quick-login="${esc(u.email)}">${esc(u.name)} (${esc(u.role)})</button>`
        )
        .join('');
    } else {
      stepLogin.hidden = true;
      stepCompany.hidden = false;
      const user = currentUser();
      document.getElementById('authUserChip').textContent = `${user.name} · ${user.role}`;
      document.getElementById('authCompanyList').innerHTML = state.companies
        .map((c, idx) => {
          const val = (c.inventory || []).reduce((s, i) => s + closingQty(i) * Number(i.unitPrice || 0), 0);
          const openPos = (c.orders || []).filter(o => ['Awaiting delivery', 'Confirmed', 'Partially received'].includes(o.status)).length;
          const cur = c.currency || 'RWF';
          const formattedVal = val >= 1000000 ? `${cur} ${(val / 1000000).toFixed(2)}M` : `${cur} ${(val / 1000).toFixed(1)}k`;
          return `<button type="button" class="company-pick-card" data-pick-company="${esc(c.id)}">
            <span class="company-pick-num">${String(idx + 1).padStart(2, '0')}</span>
            <span class="company-pick-info">
              <strong>${esc(c.name)}</strong>
              <small>${(c.inventory || []).length} items · ${formattedVal} stock value · ${openPos} open POs</small>
            </span>
            <span class="company-pick-arrow" aria-hidden="true">→</span>
          </button>`;
        })
        .join('');
    }
  }

  document.getElementById('signout').addEventListener('click', () => {
    state.signedIn = false;
    state.companySelected = false;
    saveState();
    renderAuthOverlay();
    setDrawer(false);
  });

  document.getElementById('backToLoginBtn').addEventListener('click', () => {
    state.signedIn = false;
    state.companySelected = false;
    saveState();
    renderAuthOverlay();
  });

  document.getElementById('authForm').addEventListener('submit', e => {
    e.preventDefault();
    const email = document.getElementById('authEmail').value.trim().toLowerCase();
    let matchedEmail = null;
    state.companies.forEach(c => {
      const m = (c.users || []).find(u => u.email.toLowerCase() === email);
      if (m && !matchedEmail) matchedEmail = m.email;
    });
    state.activeUserEmail = matchedEmail || company().users[0].email;
    state.signedIn = true;
    state.companySelected = false;
    saveState();
    renderAuthOverlay();
    notify(`Welcome, ${currentUser().name}. Choose a company to continue.`);
  });

  document.getElementById('quickUserButtons').addEventListener('click', e => {
    const btn = e.target.closest('[data-quick-login]');
    if (!btn) return;
    state.activeUserEmail = btn.dataset.quickLogin;
    state.signedIn = true;
    state.companySelected = false;
    saveState();
    renderAuthOverlay();
    notify(`Signed in as ${currentUser().name}. Choose a company.`);
  });

  document.getElementById('authCompanyList').addEventListener('click', e => {
    const card = e.target.closest('[data-pick-company]');
    if (!card) return;
    state.activeCompanyId = card.dataset.pickCompany;
    state.companySelected = true;
    Object.values(paginationState).forEach(p => (p.page = 1));
    saveState();
    renderAll();
    openPage('dashboard');
    notify(`Opened ${company().name} workspace.`);
  });

  document.getElementById('authCreateCompanyBtn').addEventListener('click', openAddCompanyModal);

  document.getElementById('userMenuBtn').addEventListener('click', () => {
    const co = company();
    const curr = currentUser();
    openModal(
      'Active profile & workspace',
      `<p style="margin-top:0;color:var(--muted)">Signed in as <strong>${esc(curr.name)}</strong> (${esc(curr.role)}). Switch demo profile below to test access views:</p>
       <div style="display:grid;gap:8px">
         ${co.users
           .map(
             u => `<button type="button" class="secondary" style="justify-content:space-between" data-switch-user="${esc(u.email)}">
               <span><strong>${esc(u.name)}</strong> · ${esc(u.email)}</span>
               <span class="role-pill">${esc(u.role)}${u.email === curr.email ? ' ✓' : ''}</span>
             </button>`
           )
           .join('')}
       </div>
       <div class="modal-foot">
         <button type="button" class="danger-btn" id="modalResetBtn">Reset demo data</button>
         <button type="button" class="primary" id="modalCloseUser">Done</button>
       </div>`,
      {
        onMount: root => {
          root.querySelectorAll('[data-switch-user]').forEach(b => {
            b.onclick = () => {
              state.activeUserEmail = b.dataset.switchUser;
              saveState();
              closeModal();
              renderAll();
              notify(`Switched profile to ${currentUser().name}`);
            };
          });
          root.querySelector('#modalResetBtn').onclick = () => {
            closeModal();
            confirmResetDemo();
          };
          root.querySelector('#modalCloseUser').onclick = closeModal;
        }
      }
    );
  });

  function confirmResetDemo() {
    openModal(
      'Reset prototype dataset',
      `<p style="margin-top:0;color:var(--muted)">Choose whether to restore the full <strong>100-item catalog</strong> (to test search, dropdowns, and pagination) or the compact <strong>5-item starter</strong>.</p>
       <div class="modal-foot" style="justify-content:space-between;flex-wrap:wrap">
         <button type="button" class="secondary" data-close-modal>Cancel</button>
         <div style="display:flex;gap:8px;flex-wrap:wrap">
           <button type="button" class="secondary" id="reset5Btn">5-item starter</button>
           <button type="button" class="primary" id="reset100Btn">100-item full demo</button>
         </div>
       </div>`,
      {
        onMount: root => {
          root.querySelector('[data-close-modal]').onclick = closeModal;
          root.querySelector('#reset5Btn').onclick = () => {
            state = createDefaultState(true);
            state.signedIn = true;
            state.companySelected = true;
            Object.values(paginationState).forEach(p => (p.page = 1));
            saveState();
            closeModal();
            renderAll();
            notify('Restored 5-item starter dataset.');
          };
          root.querySelector('#reset100Btn').onclick = () => {
            state = createDefaultState(false);
            state.signedIn = true;
            state.companySelected = true;
            Object.values(paginationState).forEach(p => (p.page = 1));
            saveState();
            closeModal();
            renderAll();
            notify('Restored 100-item hospitality demo dataset.');
          };
        }
      }
    );
  }

  document.getElementById('resetDemoBtn').addEventListener('click', confirmResetDemo);

  // DASHBOARD RENDERING
  function renderDashboard() {
    const co = company();
    const totalVal = co.inventory.reduce((s, i) => s + closingValue(i), 0);
    const totalIssued = co.inventory.reduce((s, i) => s + Number(i.issued), 0);
    const avgUnits = co.inventory.reduce((s, i) => s + (Number(i.open) + closingQty(i)) / 2, 0) || 1;
    const turnover = ((totalIssued / avgUnits) * 12).toFixed(1);
    const lowItems = co.inventory.filter(i => statusOf(i) !== 'in');
    const openPos = co.orders.filter(o => ['Awaiting delivery', 'Confirmed', 'Partially received'].includes(o.status));
    const incomingVal = openPos.reduce((s, o) => s + orderTotal(o), 0);

    document.getElementById('dashboardKpis').innerHTML = `
      <article class="clickable" data-page-target="inventory">
        <span class="icon blue">▦</span>
        <div>
          <small>INVENTORY VALUE</small>
          <strong>${formatRwf(totalVal, true)}</strong>
          <em>${co.inventory.length} tracked items <i>active</i></em>
        </div>
      </article>
      <article class="clickable" data-page-target="pivot">
        <span class="icon green">◔</span>
        <div>
          <small>STOCK TURNOVER</small>
          <strong>${turnover}x</strong>
          <em>${totalIssued} units issued <i>period</i></em>
        </div>
      </article>
      <article class="clickable" id="kpiLowStockCard">
        <span class="icon ${lowItems.length ? 'amber' : 'green'}">!</span>
        <div>
          <small>LOW / OUT STOCK</small>
          <strong>${lowItems.length}</strong>
          <em class="${lowItems.length ? 'warning' : ''}">${lowItems.length ? 'Action recommended' : 'All stocked'}</em>
        </div>
      </article>
      <article class="clickable" data-page-target="orders">
        <span class="icon violet">⌁</span>
        <div>
          <small>OPEN PURCHASE ORDERS</small>
          <strong>${openPos.length}</strong>
          <em>${formatRwf(incomingVal, true)} incoming</em>
        </div>
      </article>
    `;

    document.getElementById('kpiLowStockCard').addEventListener('click', () => {
      document.getElementById('inventoryStatus').value = 'low';
      paginationState.inventory.page = 1;
      openPage('inventory');
    });

    const days = Number(document.getElementById('chartRange').value);
    const base = co.movement7;
    const series =
      days === 7
        ? base
        : [
            { label: 'Wk 1', received: 84, issued: 62 },
            { label: 'Wk 2', received: 96, issued: 78 },
            { label: 'Wk 3', received: 72, issued: 85 },
            { label: 'Wk 4', received: base.reduce((a, b) => a + b.received, 0), issued: base.reduce((a, b) => a + b.issued, 0) }
          ];
    const maxVal = Math.max(10, ...series.flatMap(d => [d.received, d.issued]));
    document.getElementById('dashboardChart').innerHTML = series
      .map(d => {
        const recH = Math.max(8, Math.round((d.received / maxVal) * 100));
        const issH = Math.max(8, Math.round((d.issued / maxVal) * 100));
        return `<div class="bar-group">
          <div class="bar-tooltip">In: ${d.received} · Out: ${d.issued}</div>
          <b style="height:${recH}%" title="Received: ${d.received}"></b>
          <i style="height:${issH}%" title="Issued: ${d.issued}"></i>
          <small>${esc(d.label)}</small>
        </div>`;
      })
      .join('');

    const topIssued = [...co.inventory].sort((a, b) => b.issued - a.issued)[0];
    const criticalItem = [...lowItems].sort((a, b) => closingQty(a) - closingQty(b))[0];
    const insight1 = criticalItem
      ? `<div class="insight"><b>Low stock risk</b><p><strong>${esc(criticalItem.name)}</strong> (${esc(criticalItem.id)}) is at <strong>${closingQty(criticalItem)} ${esc(criticalItem.unit)}</strong> (threshold ${criticalItem.reorderLevel}).</p></div>`
      : `<div class="insight"><b>Healthy stock levels</b><p>All <strong>${co.inventory.length}</strong> tracked items are currently above reorder thresholds.</p></div>`;
    const insight2 = topIssued
      ? `<div class="insight"><b>Top stock movement</b><p><strong>${esc(topIssued.name)}</strong> issued <strong>${topIssued.issued} ${esc(topIssued.unit)}</strong> in the active cycle.</p></div>`
      : '';
    const insight3 = openPos.length
      ? `<div class="insight"><b>Incoming supply</b><p><strong>${openPos.length}</strong> purchase order(s) totaling <strong>${formatRwf(incomingVal)}</strong> ready to receive.</p></div>`
      : `<div class="insight"><b>Supply chain clear</b><p>No pending purchase orders awaiting delivery.</p></div>`;
    document.getElementById('dashboardInsights').innerHTML = insight1 + insight2 + insight3;

    const byCat = {};
    co.inventory.forEach(item => {
      if (!byCat[item.category]) byCat[item.category] = { open: 0, received: 0, issued: 0, value: 0 };
      byCat[item.category].open += Number(item.open);
      byCat[item.category].received += Number(item.received);
      byCat[item.category].issued += Number(item.issued);
      byCat[item.category].value += closingValue(item);
    });
    document.getElementById('dashboardPivotMini').innerHTML =
      `<div><span>Category</span><span>Opening</span><span>Received</span><span>Issued</span><span>Closing value</span></div>` +
      Object.entries(byCat)
        .map(
          ([cat, d]) =>
            `<div><b>${esc(cat)}</b><span>${d.open}</span><span>${d.received}</span><span>${d.issued}</span><strong>${formatRwf(d.value)}</strong></div>`
        )
        .join('');
  }

  document.getElementById('chartRange').addEventListener('change', renderDashboard);
  document.getElementById('refreshDataBtn').addEventListener('click', () => {
    renderAll();
    notify('Workspace metrics refreshed from live transactions.');
  });
  document.getElementById('quickAddItemBtn').addEventListener('click', () => openItemModal());

  // INVENTORY PAGE (All-field search + Category/Unit/Status dropdowns + Sort + Pagination)
  function renderInventory() {
    const co = company();
    const search = document.getElementById('inventorySearch').value.trim().toLowerCase();

    const catFilterEl = document.getElementById('inventoryCategory');
    const prevCat = catFilterEl.value;
    const categories = [...new Set(co.inventory.map(i => i.category))].sort();
    catFilterEl.innerHTML = `<option value="all">All categories</option>` + categories.map(c => `<option value="${esc(c)}">${esc(c)}</option>`).join('');
    if (categories.includes(prevCat)) catFilterEl.value = prevCat;

    const unitFilterEl = document.getElementById('inventoryUnit');
    const prevUnit = unitFilterEl.value;
    const units = [...new Set(co.inventory.map(i => i.unit))].sort();
    unitFilterEl.innerHTML = `<option value="all">All units</option>` + units.map(u => `<option value="${esc(u)}">${esc(u)}</option>`).join('');
    if (units.includes(prevUnit)) unitFilterEl.value = prevUnit;

    const catFilter = catFilterEl.value;
    const unitFilter = unitFilterEl.value;
    const statusFilter = document.getElementById('inventoryStatus').value;
    const sortMode = document.getElementById('inventorySort').value;

    const lowOrOut = co.inventory.filter(i => statusOf(i) !== 'in').length;
    const totalVal = co.inventory.reduce((s, i) => s + closingValue(i), 0);

    document.getElementById('inventoryKpis').innerHTML = `
      <article><span class="icon blue">◇</span><div><small>TRACKED ITEMS</small><strong>${co.inventory.length}</strong><em>Across ${categories.length} categories</em></div></article>
      <article><span class="icon ${lowOrOut ? 'amber' : 'green'}">!</span><div><small>LOW / OUT OF STOCK</small><strong>${lowOrOut}</strong><em class="${lowOrOut ? 'warning' : ''}">Below reorder level</em></div></article>
      <article><span class="icon green">▥</span><div><small>INVENTORY VALUE</small><strong>${formatRwf(totalVal, true)}</strong><em>${formatRwf(totalVal)} exact</em></div></article>
    `;

    const matches = co.inventory.filter(item => {
      const close = closingQty(item);
      const st = statusOf(item);
      const stText = statusLabel(st);
      const searchable = `${item.name} ${item.id} ${item.category} ${item.unit} ${stText} ${item.open} ${close} ${item.unitPrice}`.toLowerCase();
      const textHit = !search || searchable.includes(search);
      const catHit = catFilter === 'all' || item.category === catFilter;
      const unitHit = unitFilter === 'all' || item.unit === unitFilter;
      const stHit = statusFilter === 'all' || st === statusFilter;
      return textHit && catHit && unitHit && stHit;
    });

    matches.sort((a, b) => {
      if (sortMode === 'name-asc') return a.name.localeCompare(b.name);
      if (sortMode === 'close-asc') return closingQty(a) - closingQty(b);
      if (sortMode === 'close-desc') return closingQty(b) - closingQty(a);
      if (sortMode === 'value-desc') return closingValue(b) - closingValue(a);
      return a.id.localeCompare(b.id);
    });

    const pageRows = paginateRows(matches, 'inventory', 'inventoryPagination', renderInventory);

    document.getElementById('inventoryRows').innerHTML =
      pageRows
        .map(item => {
          const close = closingQty(item);
          const val = closingValue(item);
          const st = statusOf(item);
          return `<tr>
            <td><button type="button" class="link-cell" data-edit-item="${esc(item.id)}">${esc(item.name)}</button></td>
            <td>${esc(item.id)}</td>
            <td>${esc(item.category)}</td>
            <td>${esc(item.unit)}</td>
            <td class="num">${item.open}</td>
            <td class="num">+${item.received}</td>
            <td class="num">−${item.issued}</td>
            <td class="num">${item.variance ? `−${item.variance}` : '0'}</td>
            <td class="num"><strong>${close}</strong></td>
            <td class="num">${formatRwf(item.unitPrice)}</td>
            <td class="num">${formatRwf(val)}</td>
            <td><span class="status ${st}">${statusLabel(st)}</span></td>
            <td class="actions-col">
              <div class="row-actions">
                <button type="button" class="mini-btn" data-edit-item="${esc(item.id)}">Edit</button>
                <button type="button" class="mini-btn primary-lite" data-quick-issue="${esc(item.id)}">Issue</button>
              </div>
            </td>
          </tr>`;
        })
        .join('') || `<tr><td colspan="13" style="text-align:center;padding:28px;color:var(--muted)">No inventory items match your filters.</td></tr>`;
  }

  document.getElementById('inventorySearch').addEventListener('input', () => {
    paginationState.inventory.page = 1;
    renderInventory();
  });
  document.getElementById('inventoryCategory').addEventListener('change', () => {
    paginationState.inventory.page = 1;
    renderInventory();
  });
  document.getElementById('inventoryUnit').addEventListener('change', () => {
    paginationState.inventory.page = 1;
    renderInventory();
  });
  document.getElementById('inventoryStatus').addEventListener('change', () => {
    paginationState.inventory.page = 1;
    renderInventory();
  });
  document.getElementById('inventorySort').addEventListener('change', () => {
    paginationState.inventory.page = 1;
    renderInventory();
  });
  document.getElementById('inventoryAdd').addEventListener('click', () => openItemModal());
  document.getElementById('exportInventoryBtn').addEventListener('click', exportInventoryCsv);

  document.getElementById('inventoryRows').addEventListener('click', e => {
    const editBtn = e.target.closest('[data-edit-item]');
    if (editBtn) {
      openItemModal(editBtn.dataset.editItem);
      return;
    }
    const issueBtn = e.target.closest('[data-quick-issue]');
    if (issueBtn) {
      openRecordUsageModal(issueBtn.dataset.quickIssue);
    }
  });

  function openItemModal(editId = null) {
    const co = company();
    const existing = editId ? co.inventory.find(i => i.id === editId) : null;
    const nextNum = co.inventory.length + 1;
    const prefix = co.name.slice(0, 2).toUpperCase().replace(/[^A-Z]/g, 'X') || 'IT';
    const suggestedId = `${prefix}-${String(nextNum).padStart(3, '0')}`;
    const existingCats = [...new Set(['Beverages', 'Pantry', 'Supplies', 'Kitchen', 'Barware', 'Housekeeping', ...co.inventory.map(i => i.category)])];

    openModal(
      existing ? `Edit item · ${existing.name}` : 'Add inventory item',
      `<form id="itemModalForm" class="form-grid">
        <label class="form-field">Item name
          <input name="name" required value="${esc(existing?.name || '')}" placeholder="e.g. Tonic water" />
        </label>
        <label class="form-field">Item ID / SKU
          <input name="id" required value="${esc(existing?.id || suggestedId)}" ${existing ? 'readonly' : ''} />
        </label>
        <label class="form-field">Category
          <input name="category" list="catSuggestions" required value="${esc(existing?.category || 'Beverages')}" />
          <datalist id="catSuggestions">
            ${existingCats.map(c => `<option value="${esc(c)}"></option>`).join('')}
          </datalist>
        </label>
        <label class="form-field">Unit
          <select name="unit">
            ${['bottle', 'kg', 'L', 'pc', 'pack', 'box', 'tin', 'jar'].map(u => `<option value="${u}" ${existing?.unit === u ? 'selected' : ''}>${u}</option>`).join('')}
          </select>
        </label>
        <label class="form-field">Opening stock
          <input name="open" type="number" min="0" step="1" required value="${existing ? existing.open : 20}" />
        </label>
        <label class="form-field">Unit price (${esc(co.currency)})
          <input name="unitPrice" type="number" min="0" step="50" required value="${existing ? existing.unitPrice : 2500}" />
        </label>
        <label class="form-field">Reorder threshold
          <input name="reorderLevel" type="number" min="0" step="1" required value="${existing ? existing.reorderLevel : 8}" />
        </label>
        <div class="form-field" style="align-content:end">
          <div style="font-size:11px;color:var(--muted);padding:8px 10px;background:#f7f9fc;border-radius:7px;border:1px solid var(--line)">
            ${existing ? `Received: +${existing.received} · Issued: −${existing.issued} · Close: <b>${closingQty(existing)}</b>` : 'New item starts with 0 received & 0 issued.'}
          </div>
        </div>
        <div class="modal-foot form-field full" style="justify-content:space-between">
          ${existing ? `<button type="button" class="danger-btn" id="deleteItemBtn">Delete item</button>` : '<span></span>'}
          <div style="display:flex;gap:8px">
            <button type="button" class="secondary" data-close-modal>Cancel</button>
            <button type="submit" class="primary">${existing ? 'Save changes' : 'Add item'}</button>
          </div>
        </div>
      </form>`,
      {
        onMount: root => {
          root.querySelector('[data-close-modal]').onclick = closeModal;
          const delBtn = root.querySelector('#deleteItemBtn');
          if (delBtn) {
            delBtn.onclick = () => {
              co.inventory = co.inventory.filter(i => i.id !== existing.id);
              saveState();
              closeModal();
              renderAll();
              notify(`Removed ${existing.name} from inventory.`);
            };
          }
          root.querySelector('#itemModalForm').onsubmit = e => {
            e.preventDefault();
            const fd = new FormData(e.target);
            const id = String(fd.get('id')).trim();
            const name = String(fd.get('name')).trim();
            const category = String(fd.get('category')).trim() || 'General';
            const unit = String(fd.get('unit')).trim() || 'pc';
            const open = Math.max(0, Number(fd.get('open')));
            const unitPrice = Math.max(0, Number(fd.get('unitPrice')));
            const reorderLevel = Math.max(0, Number(fd.get('reorderLevel')));

            if (!existing && co.inventory.some(i => i.id.toLowerCase() === id.toLowerCase())) {
              notify(`Item ID "${id}" already exists.`);
              return;
            }
            if (existing) {
              Object.assign(existing, { name, category, unit, open, unitPrice, reorderLevel });
              notify(`Updated ${name}.`);
            } else {
              co.inventory.unshift({ id, name, category, unit, open, received: 0, issued: 0, variance: 0, unitPrice, reorderLevel });
              notify(`Added ${name} (${id}) to inventory.`);
            }
            saveState();
            closeModal();
            renderAll();
          };
        }
      }
    );
  }

  // PURCHASE ORDERS PAGE
  function renderOrders() {
    const co = company();
    const filter = document.getElementById('orderStatusFilter').value;
    const search = document.getElementById('orderSearch').value.trim().toLowerCase();

    const openOrders = co.orders.filter(o => ['Awaiting delivery', 'Confirmed', 'Partially received'].includes(o.status));
    const openVal = openOrders.reduce((s, o) => s + orderTotal(o), 0);
    const awaitingCount = co.orders.filter(o => o.status === 'Awaiting delivery' || o.status === 'Partially received').length;
    const receivedCount = co.orders.filter(o => o.status === 'Received').length;

    document.getElementById('ordersKpis').innerHTML = `
      <article><span class="icon blue">▧</span><div><small>OPEN ORDERS</small><strong>${openOrders.length}</strong><em>${formatRwf(openVal, true)} outstanding</em></div></article>
      <article><span class="icon amber">◷</span><div><small>NEEDS RECEIVING</small><strong>${awaitingCount}</strong><em class="warning">Awaiting or partial</em></div></article>
      <article><span class="icon green">✓</span><div><small>COMPLETED ORDERS</small><strong>${receivedCount}</strong><em>${co.receipts.length} GRNs logged</em></div></article>
    `;

    const matches = co.orders.filter(o => {
      const statusHit = filter === 'all' || o.status === filter;
      const itemNames = (o.items || []).map(l => `${l.itemName} ${l.itemId}`).join(' ');
      const textHit = !search || `${o.id} ${o.supplier} ${o.status} ${itemNames}`.toLowerCase().includes(search);
      return statusHit && textHit;
    });

    const pageRows = paginateRows(matches, 'orders', 'ordersPagination', renderOrders);

    document.getElementById('ordersRows').innerHTML =
      pageRows
        .map(o => {
          const canReceive = ['Awaiting delivery', 'Confirmed', 'Partially received'].includes(o.status);
          const badgeClass = o.status.split(' ')[0];
          return `<tr>
            <td><button type="button" class="link-cell" data-view-po="${esc(o.id)}">${esc(o.id)}</button></td>
            <td>${esc(o.supplier)}</td>
            <td>${formatDateDisplay(o.orderDate)}</td>
            <td>${formatDateDisplay(o.expectedDate)}</td>
            <td class="num">${o.items.length}</td>
            <td class="num"><strong>${formatRwf(orderTotal(o))}</strong></td>
            <td><span class="status ${esc(badgeClass)}">${esc(o.status)}</span></td>
            <td class="actions-col">
              <div class="row-actions">
                ${canReceive ? `<button type="button" class="mini-btn primary-lite" data-receive-po="${esc(o.id)}">Receive</button>` : ''}
                <button type="button" class="mini-btn" data-view-po="${esc(o.id)}">Details</button>
              </div>
            </td>
          </tr>`;
        })
        .join('') || `<tr><td colspan="8" style="text-align:center;padding:28px;color:var(--muted)">No purchase orders match this filter.</td></tr>`;
  }

  document.getElementById('orderStatusFilter').addEventListener('change', () => {
    paginationState.orders.page = 1;
    renderOrders();
  });
  document.getElementById('orderSearch').addEventListener('input', () => {
    paginationState.orders.page = 1;
    renderOrders();
  });
  document.getElementById('newOrderBtn').addEventListener('click', openNewPoModal);
  document.getElementById('exportOrdersBtn').addEventListener('click', exportOrdersCsv);

  document.getElementById('ordersRows').addEventListener('click', e => {
    const rec = e.target.closest('[data-receive-po]');
    if (rec) {
      openReceivePoModal(rec.dataset.receivePo);
      return;
    }
    const view = e.target.closest('[data-view-po]');
    if (view) openViewPoModal(view.dataset.viewPo);
  });

  function openNewPoModal() {
    const co = company();
    if (!co.inventory.length) {
      notify('Add at least one inventory item before creating a purchase order.');
      return;
    }
    const nextPo = `PO-${String(co.orders.length + 1).padStart(4, '0')}`;

    openModal(
      `New purchase order · ${nextPo}`,
      `<form id="poForm">
        <div class="form-grid">
          <label class="form-field">Supplier
            <input name="supplier" list="supplierList" required placeholder="e.g. Rwanda Beverage Co." value="Rwanda Beverage Co." />
            <datalist id="supplierList">
              <option value="Rwanda Beverage Co."></option>
              <option value="Kigali Coffee Works"></option>
              <option value="Hospitality Supply Ltd."></option>
              <option value="Nyarugenge Fresh Foods"></option>
            </datalist>
          </label>
          <label class="form-field">Expected delivery
            <input name="expectedDate" type="date" required value="${todayIso()}" />
          </label>
          <label class="form-field">Initial status
            <select name="status">
              <option value="Confirmed">Confirmed</option>
              <option value="Awaiting delivery">Awaiting delivery</option>
            </select>
          </label>
        </div>

        <div class="line-items-box">
          <div style="display:flex;justify-content:space-between;align-items:center">
            <strong style="font-size:12px">Order line items (search any item from catalog)</strong>
            <button type="button" class="mini-btn primary-lite" id="addPoLineBtn">＋ Add line</button>
          </div>
          <div id="poLinesContainer"></div>
          <div style="text-align:right;margin-top:12px;font-size:13px">Order total: <strong id="poLiveTotal">RWF 0</strong></div>
        </div>

        <div class="modal-foot">
          <button type="button" class="secondary" data-close-modal>Cancel</button>
          <button type="submit" class="primary">Create purchase order</button>
        </div>
      </form>`,
      {
        large: true,
        onMount: root => {
          const linesContainer = root.querySelector('#poLinesContainer');
          const liveTotalEl = root.querySelector('#poLiveTotal');

          function recalcTotal() {
            let total = 0;
            linesContainer.querySelectorAll('.line-item-row').forEach(row => {
              const qty = Number(row.querySelector('[data-po-qty]').value || 0);
              const cost = Number(row.querySelector('[data-po-cost]').value || 0);
              total += qty * cost;
            });
            liveTotalEl.textContent = formatRwf(total);
          }

          function addLine(defaultItemId = co.inventory[0].id) {
            const item = co.inventory.find(i => i.id === defaultItemId) || co.inventory[0];
            const row = document.createElement('div');
            row.className = 'line-item-row';
            row.innerHTML = `
              <div data-po-combo></div>
              <input data-po-qty type="number" min="1" step="1" value="10" placeholder="Qty" required />
              <input data-po-cost type="number" min="0" step="50" value="${item.unitPrice}" placeholder="Unit cost" required />
              <button type="button" class="danger-btn" title="Remove line">✕</button>
            `;
            const comboApi = mountItemCombobox(row.querySelector('[data-po-combo]'), {
              items: co.inventory,
              selectedId: item.id,
              name: 'lineItemId',
              onChange: picked => {
                if (picked) row.querySelector('[data-po-cost]').value = picked.unitPrice;
                recalcTotal();
              }
            });
            row._getItemId = comboApi.getValue;
            row.querySelector('[data-po-qty]').oninput = recalcTotal;
            row.querySelector('[data-po-cost]').oninput = recalcTotal;
            row.querySelector('.danger-btn').onclick = () => {
              if (linesContainer.children.length > 1) {
                row.remove();
                recalcTotal();
              }
            };
            linesContainer.appendChild(row);
            recalcTotal();
          }

          addLine();
          root.querySelector('#addPoLineBtn').onclick = () => addLine();
          root.querySelector('[data-close-modal]').onclick = closeModal;

          root.querySelector('#poForm').onsubmit = e => {
            e.preventDefault();
            const fd = new FormData(e.target);
            const items = [];
            linesContainer.querySelectorAll('.line-item-row').forEach(row => {
              const itemId = row._getItemId();
              const inv = co.inventory.find(i => i.id === itemId);
              const qtyOrdered = Math.max(1, Number(row.querySelector('[data-po-qty]').value));
              const unitCost = Math.max(0, Number(row.querySelector('[data-po-cost]').value));
              if (inv) items.push({ itemId, itemName: inv.name, qtyOrdered, qtyReceived: 0, unitCost });
            });
            co.orders.unshift({
              id: nextPo,
              supplier: String(fd.get('supplier')).trim(),
              orderDate: todayIso(),
              expectedDate: String(fd.get('expectedDate')),
              status: String(fd.get('status')),
              items
            });
            saveState();
            closeModal();
            renderAll();
            notify(`Purchase order ${nextPo} created.`);
          };
        }
      }
    );
  }

  function openViewPoModal(poId) {
    const co = company();
    const po = co.orders.find(o => o.id === poId);
    if (!po) return;
    const canReceive = ['Awaiting delivery', 'Confirmed', 'Partially received'].includes(po.status);

    openModal(
      `Purchase order ${po.id}`,
      `<div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:10px;margin-bottom:14px">
         <div>
           <div style="font-size:12px;color:var(--muted)">Supplier</div>
           <strong>${esc(po.supplier)}</strong>
         </div>
         <div>
           <div style="font-size:12px;color:var(--muted)">Expected</div>
           <strong>${formatDateDisplay(po.expectedDate)}</strong>
         </div>
         <div>
           <div style="font-size:12px;color:var(--muted)">Status</div>
           <span class="status ${esc(po.status.split(' ')[0])}">${esc(po.status)}</span>
         </div>
       </div>
       <div class="table-wrap">
         <table class="wide-table" style="min-width:460px">
           <thead><tr><th>Item</th><th class="num">Ordered</th><th class="num">Received</th><th class="num">Unit cost</th><th class="num">Subtotal</th></tr></thead>
           <tbody>
             ${po.items
               .map(
                 l => `<tr>
                   <td>${esc(l.itemName)}</td>
                   <td class="num">${l.qtyOrdered}</td>
                   <td class="num">${l.qtyReceived}</td>
                   <td class="num">${formatRwf(l.unitCost)}</td>
                   <td class="num"><strong>${formatRwf(l.qtyOrdered * l.unitCost)}</strong></td>
                 </tr>`
               )
               .join('')}
           </tbody>
         </table>
       </div>
       <div style="text-align:right;margin-top:12px;font-size:14px">Total: <strong>${formatRwf(orderTotal(po))}</strong></div>
       <div class="modal-foot" style="justify-content:space-between">
         ${canReceive ? `<button type="button" class="danger-btn" id="cancelPoBtn">Cancel PO</button>` : '<span></span>'}
         <div style="display:flex;gap:8px">
           <button type="button" class="secondary" data-close-modal>Close</button>
           ${canReceive ? `<button type="button" class="primary" id="goReceiveBtn">Receive delivery</button>` : ''}
         </div>
       </div>`,
      {
        large: true,
        onMount: root => {
          root.querySelector('[data-close-modal]').onclick = closeModal;
          const cancelBtn = root.querySelector('#cancelPoBtn');
          if (cancelBtn) {
            cancelBtn.onclick = () => {
              po.status = 'Cancelled';
              saveState();
              closeModal();
              renderAll();
              notify(`${po.id} marked as Cancelled.`);
            };
          }
          const recBtn = root.querySelector('#goReceiveBtn');
          if (recBtn) {
            recBtn.onclick = () => openReceivePoModal(po.id);
          }
        }
      }
    );
  }

  // GOODS RECEIVED PAGE
  function renderReceived() {
    const co = company();
    const search = document.getElementById('receiptsSearch').value.trim().toLowerCase();
    const matches = co.receipts.filter(r => {
      const itemsText = (r.items || []).map(i => i.itemName).join(' ');
      return !search || `${r.id} ${r.poId} ${r.supplier} ${r.notes || ''} ${itemsText}`.toLowerCase().includes(search);
    });
    const pageRows = paginateRows(matches, 'receipts', 'receiptsPagination', renderReceived);

    document.getElementById('receiptsRows').innerHTML =
      pageRows
        .map(r => {
          const totalUnits = r.items.reduce((s, i) => s + Number(i.qty), 0);
          return `<tr>
            <td><button type="button" class="link-cell" data-view-grn="${esc(r.id)}">${esc(r.id)}</button></td>
            <td>${esc(r.poId || 'Direct')}</td>
            <td>${esc(r.supplier)}</td>
            <td>${formatDateDisplay(r.receivedDate)}</td>
            <td class="num">${r.items.length}</td>
            <td class="num">${totalUnits}</td>
            <td class="num"><strong>${formatRwf(receiptTotal(r))}</strong></td>
            <td class="actions-col"><button type="button" class="mini-btn" data-view-grn="${esc(r.id)}">View</button></td>
          </tr>`;
        })
        .join('') || `<tr><td colspan="8" style="text-align:center;padding:28px;color:var(--muted)">No goods received match your search.</td></tr>`;
  }

  document.getElementById('receiptsSearch').addEventListener('input', () => {
    paginationState.receipts.page = 1;
    renderReceived();
  });
  document.getElementById('receiveGoodsTopBtn').addEventListener('click', () => openReceivePoModal());
  document.getElementById('receivePoBtn').addEventListener('click', () => openReceivePoModal());
  document.getElementById('directReceiptBtn').addEventListener('click', openDirectReceiptModal);
  document.getElementById('exportReceiptsBtn').addEventListener('click', exportReceiptsCsv);

  document.getElementById('receiptsRows').addEventListener('click', e => {
    const btn = e.target.closest('[data-view-grn]');
    if (!btn) return;
    const grn = company().receipts.find(r => r.id === btn.dataset.viewGrn);
    if (!grn) return;
    openModal(
      `Goods receipt ${grn.id}`,
      `<p style="margin-top:0;color:var(--muted)">Supplier: <strong>${esc(grn.supplier)}</strong> · Date: <strong>${formatDateDisplay(grn.receivedDate)}</strong> · Ref: <strong>${esc(grn.poId)}</strong></p>
       ${grn.notes ? `<p style="font-size:12px;background:#f7f9fc;padding:9px 12px;border-radius:8px;border:1px solid var(--line)">Notes: ${esc(grn.notes)}</p>` : ''}
       <div class="table-wrap">
         <table class="wide-table" style="min-width:420px">
           <thead><tr><th>Item</th><th class="num">Qty received</th><th class="num">Unit cost</th><th class="num">Value</th></tr></thead>
           <tbody>
             ${grn.items
               .map(
                 l => `<tr><td>${esc(l.itemName)}</td><td class="num">${l.qty}</td><td class="num">${formatRwf(l.unitCost)}</td><td class="num"><strong>${formatRwf(l.qty * l.unitCost)}</strong></td></tr>`
               )
               .join('')}
           </tbody>
         </table>
       </div>
       <div class="modal-foot"><button type="button" class="primary" data-close-modal>Done</button></div>`,
      { onMount: root => (root.querySelector('[data-close-modal]').onclick = closeModal) }
    );
  });

  function openReceivePoModal(preselectedPoId = null) {
    const co = company();
    const receivable = co.orders.filter(o => ['Awaiting delivery', 'Confirmed', 'Partially received'].includes(o.status));
    if (!receivable.length) {
      openModal(
        'No open purchase orders',
        `<p style="margin-top:0;color:var(--muted)">All existing purchase orders are already received or cancelled. You can record a direct delivery instead.</p>
         <div class="modal-foot">
           <button type="button" class="secondary" data-close-modal>Close</button>
           <button type="button" class="primary" id="switchDirectBtn">Direct goods receipt</button>
         </div>`,
        {
          onMount: root => {
            root.querySelector('[data-close-modal]').onclick = closeModal;
            root.querySelector('#switchDirectBtn').onclick = openDirectReceiptModal;
          }
        }
      );
      return;
    }

    const activePo = receivable.find(o => o.id === preselectedPoId) || receivable[0];

    openModal(
      'Receive purchase order',
      `<form id="receivePoForm">
        <div class="form-grid">
          <label class="form-field">Purchase order
            <select name="poId" id="recPoSelect">
              ${receivable.map(o => `<option value="${esc(o.id)}" ${o.id === activePo.id ? 'selected' : ''}>${esc(o.id)} · ${esc(o.supplier)}</option>`).join('')}
            </select>
          </label>
          <label class="form-field">Received date
            <input name="receivedDate" type="date" required value="${todayIso()}" />
          </label>
          <label class="form-field full">Delivery notes
            <input name="notes" placeholder="Optional delivery or condition notes" />
          </label>
        </div>
        <div class="line-items-box">
          <strong style="font-size:12px">Confirm received quantities</strong>
          <div id="receiveLines"></div>
        </div>
        <div class="modal-foot">
          <button type="button" class="secondary" data-close-modal>Cancel</button>
          <button type="submit" class="primary">Confirm &amp; update stock</button>
        </div>
      </form>`,
      {
        large: true,
        onMount: root => {
          const selectEl = root.querySelector('#recPoSelect');
          const linesEl = root.querySelector('#receiveLines');

          function renderPoLines(poId) {
            const po = co.orders.find(o => o.id === poId);
            linesEl.innerHTML = po.items
              .map((l, idx) => {
                const remaining = Math.max(0, l.qtyOrdered - l.qtyReceived);
                return `<div class="line-item-row" style="grid-template-columns:2fr 1fr 1fr">
                  <div><strong>${esc(l.itemName)}</strong><br><small style="color:var(--muted)">Ordered: ${l.qtyOrdered} · Remaining: ${remaining}</small></div>
                  <div style="font-size:12px;color:var(--muted)">${formatRwf(l.unitCost)}/unit</div>
                  <input type="number" min="0" max="${remaining}" value="${remaining}" data-rec-idx="${idx}" />
                </div>`;
              })
              .join('');
          }

          renderPoLines(selectEl.value);
          selectEl.onchange = () => renderPoLines(selectEl.value);
          root.querySelector('[data-close-modal]').onclick = closeModal;

          root.querySelector('#receivePoForm').onsubmit = e => {
            e.preventDefault();
            const fd = new FormData(e.target);
            const po = co.orders.find(o => o.id === selectEl.value);
            const receivedItems = [];
            let totalUnits = 0;

            po.items.forEach((line, idx) => {
              const qty = Math.max(0, Number(linesEl.querySelector(`[data-rec-idx="${idx}"]`).value || 0));
              if (qty > 0) {
                line.qtyReceived += qty;
                totalUnits += qty;
                receivedItems.push({ itemId: line.itemId, itemName: line.itemName, qty, unitCost: line.unitCost });
                const inv = co.inventory.find(i => i.id === line.itemId);
                if (inv) {
                  inv.received += qty;
                  if (line.unitCost > 0) inv.unitPrice = line.unitCost;
                }
              }
            });

            if (!receivedItems.length) {
              notify('Enter at least 1 unit to receive.');
              return;
            }

            const allDone = po.items.every(l => l.qtyReceived >= l.qtyOrdered);
            po.status = allDone ? 'Received' : 'Partially received';

            const grnId = `GRN-${String(co.receipts.length + 1).padStart(4, '0')}`;
            co.receipts.unshift({
              id: grnId,
              poId: po.id,
              supplier: po.supplier,
              receivedDate: String(fd.get('receivedDate')),
              notes: String(fd.get('notes') || '').trim(),
              items: receivedItems
            });

            if (co.movement7.length) {
              co.movement7[co.movement7.length - 1].received += totalUnits;
            }

            saveState();
            closeModal();
            renderAll();
            notify(`${grnId} recorded (+${totalUnits} units added to inventory).`);
          };
        }
      }
    );
  }

  function openDirectReceiptModal() {
    const co = company();
    if (!co.inventory.length) {
      notify('Add an inventory item first.');
      return;
    }
    openModal(
      'Direct goods receipt',
      `<form id="directGrnForm" class="form-grid">
        <label class="form-field">Supplier
          <input name="supplier" required value="Rwanda Beverage Co." />
        </label>
        <label class="form-field">Received date
          <input name="receivedDate" type="date" required value="${todayIso()}" />
        </label>
        <div class="form-field full">
          <span>Inventory item (type to search across all ${co.inventory.length} items)</span>
          <div id="directItemCombo"></div>
        </div>
        <label class="form-field">Quantity received
          <input name="qty" type="number" min="1" step="1" required value="12" />
        </label>
        <label class="form-field">Unit cost (${esc(co.currency)})
          <input name="unitCost" id="directUnitCost" type="number" min="0" step="50" required value="${co.inventory[0].unitPrice}" />
        </label>
        <label class="form-field full">Notes
          <input name="notes" placeholder="Optional invoice or batch #" />
        </label>
        <div class="modal-foot form-field full">
          <button type="button" class="secondary" data-close-modal>Cancel</button>
          <button type="submit" class="primary">Record receipt</button>
        </div>
      </form>`,
      {
        onMount: root => {
          const costInput = root.querySelector('#directUnitCost');
          const combo = mountItemCombobox(root.querySelector('#directItemCombo'), {
            items: co.inventory,
            selectedId: co.inventory[0].id,
            name: 'itemId',
            onChange: picked => {
              if (picked) costInput.value = picked.unitPrice;
            }
          });
          root.querySelector('[data-close-modal]').onclick = closeModal;
          root.querySelector('#directGrnForm').onsubmit = e => {
            e.preventDefault();
            const fd = new FormData(e.target);
            const itemId = combo.getValue();
            const inv = co.inventory.find(i => i.id === itemId);
            const qty = Math.max(1, Number(fd.get('qty')));
            const unitCost = Math.max(0, Number(fd.get('unitCost')));
            if (!inv) return;
            inv.received += qty;
            if (unitCost > 0) inv.unitPrice = unitCost;

            const grnId = `GRN-${String(co.receipts.length + 1).padStart(4, '0')}`;
            co.receipts.unshift({
              id: grnId,
              poId: 'Direct',
              supplier: String(fd.get('supplier')).trim(),
              receivedDate: String(fd.get('receivedDate')),
              notes: String(fd.get('notes') || '').trim(),
              items: [{ itemId, itemName: inv.name, qty, unitCost }]
            });
            if (co.movement7.length) {
              co.movement7[co.movement7.length - 1].received += qty;
            }
            saveState();
            closeModal();
            renderAll();
            notify(`${grnId} recorded: +${qty} ${inv.unit} of ${inv.name}.`);
          };
        }
      }
    );
  }

  // DEPARTMENT USAGE PAGE
  function renderUsage() {
    const co = company();
    const filter = document.getElementById('usageDeptFilter').value;
    const search = document.getElementById('usageSearch').value.trim().toLowerCase();
    const allRangeLogs = co.usageLogs.filter(u => inDateRange(u.date));
    const filteredLogs = allRangeLogs.filter(u => {
      const deptHit = filter === 'all' || u.department === filter;
      const textHit = !search || `${u.department} ${u.itemName} ${u.itemId} ${u.notes || ''}`.toLowerCase().includes(search);
      return deptHit && textHit;
    });

    const totalUnits = allRangeLogs.reduce((s, u) => s + Number(u.qty), 0);
    const totalVal = allRangeLogs.reduce((s, u) => s + Number(u.qty) * Number(u.unitCost), 0);
    const deptTotals = { Bar: 0, Kitchen: 0, Service: 0, Housekeeping: 0 };
    allRangeLogs.forEach(u => {
      deptTotals[u.department] = (deptTotals[u.department] || 0) + Number(u.qty);
    });
    const topDept = Object.entries(deptTotals).sort((a, b) => b[1] - a[1])[0] || ['Bar', 0];
    const maxDept = Math.max(1, ...Object.values(deptTotals));

    document.getElementById('usageKpis').innerHTML = `
      <article><span class="icon blue">→</span><div><small>UNITS ISSUED</small><strong>${totalUnits}</strong><em>In selected date range</em></div></article>
      <article><span class="icon violet">◔</span><div><small>CONSUMPTION VALUE</small><strong>${formatRwf(totalVal, true)}</strong><em>${formatRwf(totalVal)} total</em></div></article>
      <article><span class="icon green">★</span><div><small>TOP DEPARTMENT</small><strong>${esc(topDept[0])}</strong><em>${topDept[1]} units issued</em></div></article>
    `;

    document.getElementById('usageBars').innerHTML = Object.entries(deptTotals)
      .map(([dept, qty]) => {
        const pct = Math.round((qty / maxDept) * 100);
        return `<div class="department-row"><b>${esc(dept)}</b><i><span style="width:${pct}%"></span></i><strong>${qty} units</strong></div>`;
      })
      .join('');

    const pageRows = paginateRows(filteredLogs, 'usage', 'usagePagination', renderUsage);

    document.getElementById('usageRows').innerHTML =
      pageRows
        .map(
          u => `<tr>
            <td>${formatDateDisplay(u.date)}</td>
            <td><span class="role-pill">${esc(u.department)}</span></td>
            <td><strong>${esc(u.itemName)}</strong></td>
            <td class="num">${u.qty}</td>
            <td class="num">${formatRwf(u.qty * u.unitCost)}</td>
            <td>${esc(u.notes || '—')}</td>
            <td class="actions-col"><button type="button" class="mini-btn" data-void-usage="${esc(u.id)}">Reverse</button></td>
          </tr>`
        )
        .join('') || `<tr><td colspan="7" style="text-align:center;padding:28px;color:var(--muted)">No department usage logged matching your filter.</td></tr>`;
  }

  document.getElementById('usageDeptFilter').addEventListener('change', () => {
    paginationState.usage.page = 1;
    renderUsage();
  });
  document.getElementById('usageSearch').addEventListener('input', () => {
    paginationState.usage.page = 1;
    renderUsage();
  });
  document.getElementById('recordUsageBtn').addEventListener('click', () => openRecordUsageModal());
  document.getElementById('exportUsageBtn').addEventListener('click', exportUsageCsv);

  document.getElementById('usageRows').addEventListener('click', e => {
    const btn = e.target.closest('[data-void-usage]');
    if (!btn) return;
    const co = company();
    const idx = co.usageLogs.findIndex(u => u.id === btn.dataset.voidUsage);
    if (idx === -1) return;
    const entry = co.usageLogs[idx];
    const inv = co.inventory.find(i => i.id === entry.itemId);
    if (inv) inv.issued = Math.max(0, inv.issued - entry.qty);
    co.usageLogs.splice(idx, 1);
    saveState();
    renderAll();
    notify(`Reversed usage of ${entry.qty} ${entry.itemName} back to inventory.`);
  });

  function openRecordUsageModal(preselectItemId = null) {
    const co = company();
    const availableItems = co.inventory.filter(i => closingQty(i) > 0);
    if (!availableItems.length) {
      notify('No items have available closing stock to issue.');
      return;
    }
    const defaultItem = availableItems.find(i => i.id === preselectItemId) || availableItems[0];

    openModal(
      'Record department usage',
      `<form id="usageForm" class="form-grid">
        <label class="form-field">Department
          <select name="department">
            <option value="Bar">Bar</option>
            <option value="Kitchen">Kitchen</option>
            <option value="Service">Service</option>
            <option value="Housekeeping">Housekeeping</option>
          </select>
        </label>
        <label class="form-field">Date
          <input name="date" type="date" required value="${todayIso()}" />
        </label>
        <div class="form-field full">
          <span>Item (search across ${availableItems.length} stocked items)</span>
          <div id="usageItemCombo"></div>
        </div>
        <label class="form-field">Quantity issued
          <input name="qty" id="usageQtyInput" type="number" min="1" max="${closingQty(defaultItem)}" step="1" required value="1" />
        </label>
        <label class="form-field">Notes
          <input name="notes" placeholder="e.g. Evening service restock" />
        </label>
        <div class="modal-foot form-field full">
          <button type="button" class="secondary" data-close-modal>Cancel</button>
          <button type="submit" class="primary">Issue stock</button>
        </div>
      </form>`,
      {
        onMount: root => {
          const qtyInput = root.querySelector('#usageQtyInput');
          const combo = mountItemCombobox(root.querySelector('#usageItemCombo'), {
            items: availableItems,
            selectedId: defaultItem.id,
            name: 'itemId',
            onChange: picked => {
              if (picked) qtyInput.max = String(closingQty(picked));
            }
          });
          root.querySelector('[data-close-modal]').onclick = closeModal;
          root.querySelector('#usageForm').onsubmit = e => {
            e.preventDefault();
            const fd = new FormData(e.target);
            const inv = co.inventory.find(i => i.id === combo.getValue());
            if (!inv) return;
            const avail = closingQty(inv);
            const qty = Math.max(1, Number(fd.get('qty')));
            if (qty > avail) {
              notify(`Only ${avail} ${inv.unit} of ${inv.name} available.`);
              return;
            }
            inv.issued += qty;
            co.usageLogs.unshift({
              id: `USG-${Date.now().toString().slice(-4)}`,
              date: String(fd.get('date')),
              department: String(fd.get('department')),
              itemId: inv.id,
              itemName: inv.name,
              qty,
              unitCost: inv.unitPrice,
              notes: String(fd.get('notes') || '').trim()
            });
            if (co.movement7.length) {
              co.movement7[co.movement7.length - 1].issued += qty;
            }
            saveState();
            closeModal();
            renderAll();
            const lowMsg = statusOf(inv) !== 'in' ? ` Warning: ${inv.name} is now ${statusLabel(statusOf(inv)).toLowerCase()}!` : '';
            notify(`Issued ${qty} ${inv.unit} of ${inv.name} to ${fd.get('department')}.${lowMsg}`);
          };
        }
      }
    );
  }

  // MISSING & DAMAGED (VARIANCE) PAGE
  function renderVariance() {
    const co = company();
    const filter = document.getElementById('varianceStatusFilter').value;
    const search = document.getElementById('varianceSearch').value.trim().toLowerCase();

    const totalRemoved = co.variances.reduce((s, v) => s + Number(v.qty), 0);
    const totalVal = co.variances.reduce((s, v) => s + Number(v.qty) * Number(v.unitCost), 0);
    const openCount = co.variances.filter(v => v.status === 'Open').length;

    document.getElementById('varianceKpis').innerHTML = `
      <article><span class="icon amber">!</span><div><small>UNITS REMOVED</small><strong>${totalRemoved}</strong><em class="warning">Across ${co.variances.length} incident(s)</em></div></article>
      <article><span class="icon violet">◇</span><div><small>VALUE OF VARIANCE</small><strong>${formatRwf(totalVal, true)}</strong><em>${formatRwf(totalVal)} total</em></div></article>
      <article><span class="icon ${openCount ? 'amber' : 'green'}">◷</span><div><small>OPEN INCIDENTS</small><strong>${openCount}</strong><em>${openCount ? 'Needs review' : 'All resolved'}</em></div></article>
    `;

    const matches = co.variances.filter(v => {
      const stHit = filter === 'all' || v.status === filter;
      const textHit = !search || `${v.id} ${v.itemName} ${v.reason} ${v.department} ${v.status}`.toLowerCase().includes(search);
      return stHit && textHit;
    });

    const pageRows = paginateRows(matches, 'variance', 'variancePagination', renderVariance);

    document.getElementById('varianceRows').innerHTML =
      pageRows
        .map(
          v => `<tr>
            <td><strong>${esc(v.id)}</strong></td>
            <td>${formatDateDisplay(v.date)}</td>
            <td>${esc(v.itemName)}</td>
            <td>${esc(v.reason)}</td>
            <td>${esc(v.department)}</td>
            <td class="num">−${v.qty}</td>
            <td class="num">${formatRwf(v.qty * v.unitCost)}</td>
            <td><span class="status ${esc(v.status)}">${esc(v.status)}</span></td>
            <td class="actions-col">
              <button type="button" class="mini-btn ${v.status === 'Open' ? 'primary-lite' : ''}" data-toggle-var="${esc(v.id)}">
                ${v.status === 'Open' ? 'Mark resolved' : 'Reopen'}
              </button>
            </td>
          </tr>`
        )
        .join('') || `<tr><td colspan="9" style="text-align:center;padding:28px;color:var(--muted)">No variance incidents recorded.</td></tr>`;
  }

  document.getElementById('varianceStatusFilter').addEventListener('change', () => {
    paginationState.variance.page = 1;
    renderVariance();
  });
  document.getElementById('varianceSearch').addEventListener('input', () => {
    paginationState.variance.page = 1;
    renderVariance();
  });
  document.getElementById('recordVarianceBtn').addEventListener('click', openRecordVarianceModal);

  document.getElementById('varianceRows').addEventListener('click', e => {
    const btn = e.target.closest('[data-toggle-var]');
    if (!btn) return;
    const v = company().variances.find(x => x.id === btn.dataset.toggleVar);
    if (!v) return;
    v.status = v.status === 'Open' ? 'Resolved' : 'Open';
    saveState();
    renderAll();
    notify(`${v.id} marked as ${v.status}.`);
  });

  function openRecordVarianceModal() {
    const co = company();
    const available = co.inventory.filter(i => closingQty(i) > 0);
    if (!available.length) {
      notify('No stock available to adjust.');
      return;
    }

    openModal(
      'Record missing or damaged stock',
      `<form id="varianceForm" class="form-grid">
        <div class="form-field full">
          <span>Item (search across ${available.length} stocked items)</span>
          <div id="varItemCombo"></div>
        </div>
        <label class="form-field">Quantity lost / damaged
          <input name="qty" id="varQtyInput" type="number" min="1" max="${closingQty(available[0])}" step="1" required value="1" />
        </label>
        <label class="form-field">Reason
          <select name="reason">
            <option value="Damaged">Damaged</option>
            <option value="Breakage">Breakage</option>
            <option value="Expired">Expired</option>
            <option value="Missing">Missing / Shrinkage</option>
            <option value="Spillage">Spillage</option>
          </select>
        </label>
        <label class="form-field">Department
          <select name="department">
            <option value="Bar">Bar</option>
            <option value="Kitchen">Kitchen</option>
            <option value="Service">Service</option>
            <option value="Storage">Storage</option>
          </select>
        </label>
        <label class="form-field">Date
          <input name="date" type="date" required value="${todayIso()}" />
        </label>
        <label class="form-field full">Incident notes
          <textarea name="notes" placeholder="Describe what happened..."></textarea>
        </label>
        <div class="modal-foot form-field full">
          <button type="button" class="secondary" data-close-modal>Cancel</button>
          <button type="submit" class="primary">Record variance</button>
        </div>
      </form>`,
      {
        onMount: root => {
          const qtyInput = root.querySelector('#varQtyInput');
          const combo = mountItemCombobox(root.querySelector('#varItemCombo'), {
            items: available,
            selectedId: available[0].id,
            name: 'itemId',
            onChange: picked => {
              if (picked) qtyInput.max = String(closingQty(picked));
            }
          });
          root.querySelector('[data-close-modal]').onclick = closeModal;
          root.querySelector('#varianceForm').onsubmit = e => {
            e.preventDefault();
            const fd = new FormData(e.target);
            const inv = co.inventory.find(i => i.id === combo.getValue());
            if (!inv) return;
            const qty = Math.max(1, Number(fd.get('qty')));
            if (qty > closingQty(inv)) {
              notify(`Cannot remove more than ${closingQty(inv)} ${inv.unit}.`);
              return;
            }
            inv.variance += qty;
            const id = `VAR-${String(co.variances.length + 1).padStart(3, '0')}`;
            co.variances.unshift({
              id,
              date: String(fd.get('date')),
              itemId: inv.id,
              itemName: inv.name,
              qty,
              reason: String(fd.get('reason')),
              department: String(fd.get('department')),
              status: 'Open',
              unitCost: inv.unitPrice,
              notes: String(fd.get('notes') || '').trim()
            });
            saveState();
            closeModal();
            renderAll();
            notify(`Variance ${id} recorded (−${qty} ${inv.unit} of ${inv.name}).`);
          };
        }
      }
    );
  }

  // ROOMS & TABLES PAGE
  function renderRooms() {
    const co = company();
    const totalTables = co.rooms.reduce((s, r) => s + r.tables.length, 0);
    const totalSeats = co.rooms.reduce((s, r) => s + r.tables.reduce((ts, t) => ts + Number(t.seats), 0), 0);
    const availTables = co.rooms.reduce((s, r) => s + r.tables.filter(t => t.status === 'Available').length, 0);

    document.getElementById('roomsKpis').innerHTML = `
      <article><span class="icon blue">⌑</span><div><small>SERVICE AREAS</small><strong>${co.rooms.length}</strong><em>Active rooms</em></div></article>
      <article><span class="icon violet">☕</span><div><small>TABLES &amp; SEATING</small><strong>${totalTables}</strong><em>${totalSeats} total seats</em></div></article>
      <article><span class="icon green">✓</span><div><small>AVAILABLE NOW</small><strong>${availTables}</strong><em>Ready for guests</em></div></article>
    `;

    document.getElementById('roomsGrid').innerHTML = co.rooms
      .map(r => {
        const seats = r.tables.reduce((s, t) => s + Number(t.seats), 0);
        const avail = r.tables.filter(t => t.status === 'Available').length;
        return `<article class="card">
          <span>${esc(r.icon)}</span>
          <h2>${esc(r.name)}</h2>
          <p>${r.tables.length} tables · ${seats} seats · <strong>${avail} available</strong></p>
          <button type="button" class="secondary" data-manage-room="${esc(r.id)}">Manage tables</button>
        </article>`;
      })
      .join('');
  }

  document.getElementById('addRoomBtn').addEventListener('click', () => {
    openModal(
      'Add service room',
      `<form id="addRoomForm" class="form-grid">
        <label class="form-field">Room name
          <input name="name" required placeholder="e.g. Rooftop lounge" />
        </label>
        <label class="form-field">Icon
          <select name="icon">
            <option value="☕">☕ Dining</option>
            <option value="◫">◫ Terrace</option>
            <option value="▥">▥ Bar</option>
            <option value="★">★ VIP Lounge</option>
          </select>
        </label>
        <label class="form-field">Initial tables
          <input name="tableCount" type="number" min="1" max="20" value="4" required />
        </label>
        <label class="form-field">Seats per table
          <input name="seats" type="number" min="1" max="16" value="4" required />
        </label>
        <div class="modal-foot form-field full">
          <button type="button" class="secondary" data-close-modal>Cancel</button>
          <button type="submit" class="primary">Create room</button>
        </div>
      </form>`,
      {
        onMount: root => {
          root.querySelector('[data-close-modal]').onclick = closeModal;
          root.querySelector('#addRoomForm').onsubmit = e => {
            e.preventDefault();
            const fd = new FormData(e.target);
            const name = String(fd.get('name')).trim();
            const count = Math.min(20, Math.max(1, Number(fd.get('tableCount'))));
            const seats = Math.max(1, Number(fd.get('seats')));
            const prefix = name.slice(0, 2).toUpperCase().replace(/[^A-Z]/g, 'R') || 'R';
            const tables = Array.from({ length: count }, (_, idx) => ({
              id: `${prefix}-${Date.now().toString().slice(-3)}-${idx + 1}`,
              label: `${prefix}-${String(idx + 1).padStart(2, '0')}`,
              seats,
              status: 'Available'
            }));
            company().rooms.push({
              id: `RM-${Date.now().toString().slice(-4)}`,
              name,
              icon: String(fd.get('icon')),
              type: 'Dining',
              tables
            });
            saveState();
            closeModal();
            renderAll();
            notify(`Added "${name}" with ${count} tables.`);
          };
        }
      }
    );
  });

  document.getElementById('roomsGrid').addEventListener('click', e => {
    const btn = e.target.closest('[data-manage-room]');
    if (!btn) return;
    openManageRoomModal(btn.dataset.manageRoom);
  });

  function openManageRoomModal(roomId) {
    const co = company();
    const room = co.rooms.find(r => r.id === roomId);
    if (!room) return;
    const statuses = ['Available', 'Occupied', 'Reserved', 'Cleaning'];

    function drawBody() {
      return `
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px">
          <span style="color:var(--muted);font-size:12px">Click any table status pill to cycle status</span>
          <div style="display:flex;gap:8px">
            <input id="newTableSeats" type="number" min="1" max="16" value="4" style="width:70px;height:34px;padding:0 8px" title="Seats" />
            <button type="button" class="primary" id="addTableBtn" style="padding:7px 12px">＋ Add table</button>
          </div>
        </div>
        <div class="table-grid">
          ${room.tables
            .map(
              t => `<div class="floor-table-card">
                <header>
                  <strong>${esc(t.label)}</strong>
                  <button type="button" class="step-del" data-del-table="${esc(t.id)}" title="Remove table">✕</button>
                </header>
                <div style="font-size:12px;color:var(--muted)">${t.seats} seats</div>
                <button type="button" class="status ${esc(t.status)}" style="border:0;justify-content:center" data-cycle-table="${esc(t.id)}">${esc(t.status)}</button>
              </div>`
            )
            .join('')}
        </div>
        <div class="modal-foot" style="justify-content:space-between">
          <button type="button" class="danger-btn" id="deleteRoomBtn">Delete room</button>
          <button type="button" class="primary" data-close-modal>Done</button>
        </div>
      `;
    }

    function bindModal(root) {
      root.querySelector('[data-close-modal]').onclick = closeModal;
      root.querySelector('#deleteRoomBtn').onclick = () => {
        co.rooms = co.rooms.filter(r => r.id !== room.id);
        saveState();
        closeModal();
        renderAll();
        notify(`Removed room "${room.name}".`);
      };
      root.querySelector('#addTableBtn').onclick = () => {
        const seats = Math.max(1, Number(root.querySelector('#newTableSeats').value || 4));
        const nextNum = room.tables.length + 1;
        const prefix = room.name.slice(0, 2).toUpperCase().replace(/[^A-Z]/g, 'T') || 'T';
        room.tables.push({
          id: `${prefix}-${Date.now().toString().slice(-4)}`,
          label: `${prefix}-${String(nextNum).padStart(2, '0')}`,
          seats,
          status: 'Available'
        });
        saveState();
        renderRooms();
        root.innerHTML = drawBody();
        bindModal(root);
      };
      root.querySelectorAll('[data-cycle-table]').forEach(btn => {
        btn.onclick = () => {
          const tbl = room.tables.find(t => t.id === btn.dataset.cycleTable);
          if (!tbl) return;
          const idx = statuses.indexOf(tbl.status);
          tbl.status = statuses[(idx + 1) % statuses.length];
          saveState();
          renderRooms();
          root.innerHTML = drawBody();
          bindModal(root);
        };
      });
      root.querySelectorAll('[data-del-table]').forEach(btn => {
        btn.onclick = () => {
          room.tables = room.tables.filter(t => t.id !== btn.dataset.delTable);
          saveState();
          renderRooms();
          root.innerHTML = drawBody();
          bindModal(root);
        };
      });
    }

    openModal(`${room.icon} ${room.name} · Table floor`, drawBody(), { large: true, onMount: bindModal });
  }

  // REPORTS PAGE
  let reportPage = 1;
  let reportPageSize = 10;

  function renderReports() {
    const co = company();
    const previewCard = document.getElementById('reportPreviewCard');
    let title = '';
    let headers = [];
    let allRows = [];

    if (activeReportKey === 'valuation') {
      title = 'Stock valuation report';
      headers = ['Item', 'Category', 'Closing qty', 'Unit price', 'Total value'];
      allRows = co.inventory.map(i => [i.name, i.category, `${closingQty(i)} ${i.unit}`, formatRwf(i.unitPrice), formatRwf(closingValue(i))]);
    } else if (activeReportKey === 'movement') {
      title = 'Stock movement summary';
      headers = ['Item', 'Open', 'Received', 'Issued', 'Variance', 'Close'];
      allRows = co.inventory.map(i => [i.name, i.open, `+${i.received}`, `−${i.issued}`, i.variance ? `−${i.variance}` : '0', closingQty(i)]);
    } else {
      title = 'Reorder & variance alert report';
      headers = ['Item', 'On hand', 'Reorder level', 'Status', 'Suggested order'];
      allRows = co.inventory.map(i => {
        const close = closingQty(i);
        const st = statusOf(i);
        const suggest = st === 'in' ? 0 : Math.max(10, i.reorderLevel * 2 - close);
        return [i.name, `${close} ${i.unit}`, i.reorderLevel, statusLabel(st), suggest ? `${suggest} ${i.unit}` : 'OK'];
      });
    }

    const totalPages = Math.max(1, Math.ceil(allRows.length / reportPageSize));
    if (reportPage > totalPages) reportPage = totalPages;
    const startIdx = (reportPage - 1) * reportPageSize;
    const rows = allRows.slice(startIdx, startIdx + reportPageSize);

    previewCard.innerHTML = `
      <div class="card-head">
        <div>
          <h2>${esc(title)}</h2>
          <p>Live report generated from ${esc(co.name)} (${allRows.length} items)</p>
        </div>
        <button type="button" class="secondary" id="exportActiveReportBtn">⇩ Export this report</button>
      </div>
      <div class="table-wrap">
        <table class="wide-table">
          <thead><tr>${headers.map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead>
          <tbody>${rows.map(r => `<tr>${r.map(c => `<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody>
        </table>
      </div>
      <div class="pagination-bar" id="reportPaginationInner"></div>
    `;
    previewCard.querySelector('#exportActiveReportBtn').onclick = () => exportReportKey(activeReportKey);

    const pagEl = previewCard.querySelector('#reportPaginationInner');
    pagEl.innerHTML = `
      <div class="pagination-info">
        <span>Showing <strong>${allRows.length ? startIdx + 1 : 0}–${Math.min(allRows.length, startIdx + rows.length)}</strong> of <strong>${allRows.length}</strong></span>
        <select id="reportPageSizeSel" aria-label="Rows per page">
          ${[10, 25, 50, 100].map(sz => `<option value="${sz}" ${reportPageSize === sz ? 'selected' : ''}>${sz} / page</option>`).join('')}
        </select>
      </div>
      <div class="pagination-controls">
        <button type="button" class="page-btn" id="repPrevBtn" ${reportPage === 1 ? 'disabled' : ''}>Prev</button>
        <span style="padding:0 8px">Page <strong>${reportPage}</strong> of ${totalPages}</span>
        <button type="button" class="page-btn" id="repNextBtn" ${reportPage === totalPages ? 'disabled' : ''}>Next</button>
      </div>
    `;
    pagEl.querySelector('#reportPageSizeSel').onchange = e => {
      reportPageSize = Number(e.target.value);
      reportPage = 1;
      renderReports();
    };
    pagEl.querySelector('#repPrevBtn').onclick = () => {
      if (reportPage > 1) {
        reportPage--;
        renderReports();
      }
    };
    pagEl.querySelector('#repNextBtn').onclick = () => {
      if (reportPage < totalPages) {
        reportPage++;
        renderReports();
      }
    };
  }

  function exportReportKey(key) {
    const co = company();
    if (key === 'valuation') {
      downloadCsv(
        `${co.id}-valuation-report.csv`,
        ['Item', 'SKU', 'Category', 'Closing Qty', 'Unit Price', 'Closing Value'],
        co.inventory.map(i => [i.name, i.id, i.category, closingQty(i), i.unitPrice, closingValue(i)])
      );
    } else if (key === 'movement') {
      exportInventoryCsv();
    } else {
      downloadCsv(
        `${co.id}-reorder-report.csv`,
        ['Item', 'SKU', 'Closing Qty', 'Reorder Level', 'Status'],
        co.inventory.map(i => [i.name, i.id, closingQty(i), i.reorderLevel, statusLabel(statusOf(i))])
      );
    }
  }

  document.getElementById('reportsCards').addEventListener('click', e => {
    const prev = e.target.closest('[data-report]');
    if (prev) {
      activeReportKey = prev.dataset.report;
      reportPage = 1;
      renderReports();
      notify('Report preview updated.');
      return;
    }
    const exp = e.target.closest('[data-export-report]');
    if (exp) exportReportKey(exp.dataset.exportReport);
  });

  // ADMIN ACCESS PAGE
  function renderAdmin() {
    const co = company();
    const search = document.getElementById('adminSearch').value.trim().toLowerCase();
    const roleFilter = document.getElementById('adminRoleFilter').value;

    document.getElementById('membersCountLabel').textContent = `${co.users.length} people with workspace access`;

    const matches = co.users.filter(u => {
      const roleHit = roleFilter === 'all' || u.role === roleFilter;
      const textHit = !search || `${u.name} ${u.email} ${u.role}`.toLowerCase().includes(search);
      return roleHit && textHit;
    });

    const pageRows = paginateRows(matches, 'admin', 'adminPagination', renderAdmin);

    document.getElementById('adminRows').innerHTML =
      pageRows
        .map(
          u => `<tr>
            <td><strong>${esc(u.name)}</strong></td>
            <td>${esc(u.email)}</td>
            <td>
              <select data-role-user="${esc(u.id)}" aria-label="Role for ${esc(u.name)}">
                ${['Administrator', 'Manager', 'Stock clerk', 'Viewer'].map(r => `<option value="${r}" ${u.role === r ? 'selected' : ''}>${r}</option>`).join('')}
              </select>
            </td>
            <td><span class="status ${esc(u.status)}">${esc(u.status)}</span></td>
            <td>${esc(u.lastActive)}</td>
            <td class="actions-col">
              <button type="button" class="danger-btn" data-remove-user="${esc(u.id)}">Remove</button>
            </td>
          </tr>`
        )
        .join('') || `<tr><td colspan="6" style="text-align:center;padding:28px;color:var(--muted)">No workspace members match your filter.</td></tr>`;
  }

  document.getElementById('adminSearch').addEventListener('input', () => {
    paginationState.admin.page = 1;
    renderAdmin();
  });
  document.getElementById('adminRoleFilter').addEventListener('change', () => {
    paginationState.admin.page = 1;
    renderAdmin();
  });

  document.getElementById('adminRows').addEventListener('change', e => {
    const sel = e.target.closest('[data-role-user]');
    if (!sel) return;
    const co = company();
    const user = co.users.find(u => u.id === sel.dataset.roleUser);
    if (!user) return;
    user.role = sel.value;
    saveState();
    updateHeaderShell();
    notify(`Updated ${user.name}'s role to ${user.role}.`);
  });

  document.getElementById('adminRows').addEventListener('click', e => {
    const btn = e.target.closest('[data-remove-user]');
    if (!btn) return;
    const co = company();
    const user = co.users.find(u => u.id === btn.dataset.removeUser);
    if (!user) return;
    const admins = co.users.filter(u => u.role === 'Administrator');
    if (user.role === 'Administrator' && admins.length <= 1) {
      notify('Cannot remove the last Administrator.');
      return;
    }
    co.users = co.users.filter(u => u.id !== user.id);
    if (state.activeUserEmail === user.email) {
      state.activeUserEmail = co.users[0].email;
    }
    saveState();
    renderAll();
    notify(`Removed ${user.name} from workspace.`);
  });

  document.getElementById('inviteUserBtn').addEventListener('click', () => {
    openModal(
      'Invite workspace member',
      `<form id="inviteForm" class="form-grid">
        <label class="form-field full">Full name
          <input name="name" required placeholder="e.g. Nadine Uwase" />
        </label>
        <label class="form-field">Email address
          <input name="email" type="email" required placeholder="nadine@gorillasip.rw" />
        </label>
        <label class="form-field">Role
          <select name="role">
            <option value="Manager">Manager</option>
            <option value="Stock clerk">Stock clerk</option>
            <option value="Viewer">Viewer</option>
            <option value="Administrator">Administrator</option>
          </select>
        </label>
        <div class="modal-foot form-field full">
          <button type="button" class="secondary" data-close-modal>Cancel</button>
          <button type="submit" class="primary">Send invite</button>
        </div>
      </form>`,
      {
        onMount: root => {
          root.querySelector('[data-close-modal]').onclick = closeModal;
          root.querySelector('#inviteForm').onsubmit = e => {
            e.preventDefault();
            const fd = new FormData(e.target);
            const email = String(fd.get('email')).trim().toLowerCase();
            if (company().users.some(u => u.email.toLowerCase() === email)) {
              notify('A user with this email already has access.');
              return;
            }
            company().users.push({
              id: `USR-${Date.now().toString().slice(-4)}`,
              name: String(fd.get('name')).trim(),
              email,
              role: String(fd.get('role')),
              status: 'Invited',
              lastActive: 'Pending'
            });
            saveState();
            closeModal();
            renderAll();
            notify(`Invitation sent to ${email}.`);
          };
        }
      }
    );
  });

  // PIVOT TABLE ENGINE (with pagination)
  const MEASURE_META = {
    open: { label: 'Sum of opening', fn: i => Number(i.open) },
    received: { label: 'Sum of received', fn: i => Number(i.received) },
    issued: { label: 'Sum of issued', fn: i => Number(i.issued) },
    variance: { label: 'Sum of variance', fn: i => Number(i.variance) },
    close: { label: 'Sum of closing qty', fn: i => closingQty(i) },
    value: { label: 'Sum of closing value', fn: i => closingValue(i), isCurrency: true }
  };

  function getSelectedPivotMeasures() {
    const checked = [...document.querySelectorAll('#pivotFieldCheckboxes input:checked')].map(el => el.value);
    return checked.length ? checked : ['close'];
  }

  function buildPivotData() {
    const co = company();
    const grouping = document.getElementById('pivotGrouping').value;
    const measures = getSelectedPivotMeasures();
    const groups = new Map();

    co.inventory.forEach(item => {
      let key;
      let sub = item.name;
      if (grouping === 'category-item') key = item.category;
      else if (grouping === 'category') {
        key = item.category;
        sub = null;
      } else if (grouping === 'status') key = statusLabel(statusOf(item));
      else {
        key = item.name;
        sub = null;
      }
      if (!groups.has(key)) groups.set(key, []);
      groups.get(key).push({ item, sub });
    });

    return { grouping, measures, groups };
  }

  function renderPivot() {
    const { grouping, measures, groups } = buildPivotData();
    const rowDrops = grouping === 'category-item' ? ['Category', 'Item'] : grouping === 'status' ? ['Status', 'Item'] : grouping === 'category' ? ['Category'] : ['Item'];
    document.getElementById('pivotRowsDrop').innerHTML = rowDrops.map(r => `<b>${esc(r)}</b>`).join('');
    document.getElementById('pivotValuesDrop').innerHTML = measures.map(m => `<b>${esc(MEASURE_META[m].label)}</b>`).join('');

    const hasSub = grouping === 'category-item' || grouping === 'status';
    const firstCol = grouping === 'status' ? 'Status' : grouping === 'item' ? 'Item' : 'Category';
    const headHtml = `<thead><tr><th>${firstCol}</th>${hasSub ? '<th>Item</th>' : ''}${measures.map(m => `<th class="num">${esc(MEASURE_META[m].label)}</th>`).join('')}</tr></thead>`;

    const grand = Object.fromEntries(measures.map(m => [m, 0]));
    const flatRowsHtml = [];

    groups.forEach((entries, groupName) => {
      const subTotals = Object.fromEntries(measures.map(m => [m, 0]));
      entries.forEach(({ item }) => {
        measures.forEach(m => {
          const v = MEASURE_META[m].fn(item);
          subTotals[m] += v;
          grand[m] += v;
        });
      });

      if (hasSub) {
        flatRowsHtml.push(
          `<tr class="group-row"><td colspan="2">${esc(groupName)} (${entries.length})</td>${measures
            .map(m => `<td class="num">${MEASURE_META[m].isCurrency ? formatRwf(subTotals[m]) : subTotals[m]}</td>`)
            .join('')}</tr>`
        );
        entries.forEach(({ item, sub }) => {
          flatRowsHtml.push(
            `<tr><td></td><td>${esc(sub)}</td>${measures
              .map(m => {
                const v = MEASURE_META[m].fn(item);
                return `<td class="num">${MEASURE_META[m].isCurrency ? formatRwf(v) : v}</td>`;
              })
              .join('')}</tr>`
          );
        });
      } else {
        flatRowsHtml.push(
          `<tr><td><strong>${esc(groupName)}</strong></td>${measures
            .map(m => `<td class="num">${MEASURE_META[m].isCurrency ? formatRwf(subTotals[m]) : subTotals[m]}</td>`)
            .join('')}</tr>`
        );
      }
    });

    const pageRows = paginateRows(flatRowsHtml, 'pivot', 'pivotPagination', renderPivot);
    const grandRow = `<tr class="total"><td ${hasSub ? 'colspan="2"' : ''}>Grand total</td>${measures
      .map(m => `<td class="num">${MEASURE_META[m].isCurrency ? formatRwf(grand[m]) : grand[m]}</td>`)
      .join('')}</tr>`;

    document.getElementById('pivotTable').innerHTML = `${headHtml}<tbody>${pageRows.join('')}${grandRow}</tbody>`;
  }

  document.getElementById('pivotGrouping').addEventListener('change', () => {
    paginationState.pivot.page = 1;
    renderPivot();
  });
  document.getElementById('pivotFieldCheckboxes').addEventListener('change', () => {
    document.getElementById('pivotMeasure').value = 'custom';
    renderPivot();
  });
  document.getElementById('pivotMeasure').addEventListener('change', e => {
    const mode = e.target.value;
    if (mode === 'custom') return;
    const boxes = document.querySelectorAll('#pivotFieldCheckboxes input');
    boxes.forEach(cb => {
      if (mode === 'all') cb.checked = true;
      else cb.checked = cb.value === mode;
    });
    renderPivot();
  });
  document.getElementById('pivotFieldSearch').addEventListener('input', e => {
    const q = e.target.value.trim().toLowerCase();
    document.querySelectorAll('#pivotFieldCheckboxes label').forEach(lbl => {
      lbl.style.display = lbl.textContent.toLowerCase().includes(q) ? 'flex' : 'none';
    });
  });
  document.getElementById('refreshPivotBtn').addEventListener('click', () => {
    renderPivot();
    notify('Pivot table recalculated from live inventory.');
  });
  document.getElementById('exportPivotBtn').addEventListener('click', () => {
    const { grouping, measures, groups } = buildPivotData();
    const hasSub = grouping === 'category-item' || grouping === 'status';
    const headers = [...(hasSub ? ['Group', 'Item'] : ['Group']), ...measures.map(m => MEASURE_META[m].label)];
    const rows = [];
    groups.forEach((entries, groupName) => {
      if (hasSub) {
        entries.forEach(({ item, sub }) => {
          rows.push([groupName, sub, ...measures.map(m => MEASURE_META[m].fn(item))]);
        });
      } else {
        rows.push([
          groupName,
          ...measures.map(m => entries.reduce((s, { item }) => s + MEASURE_META[m].fn(item), 0))
        ]);
      }
    });
    downloadCsv(`${company().id}-pivot-export.csv`, headers, rows);
  });

  // POWER BI PAGE
  function renderPowerBi() {
    const co = company();
    document.getElementById('biBannerTitle').textContent = `${co.name} inventory report`;
    const byCat = {};
    let totalVal = 0;
    co.inventory.forEach(i => {
      const v = closingValue(i);
      byCat[i.category] = (byCat[i.category] || 0) + v;
      totalVal += v;
    });
    const maxCat = Math.max(1, ...Object.values(byCat));
    document.getElementById('biCategoryBars').innerHTML = Object.entries(byCat)
      .sort((a, b) => b[1] - a[1])
      .map(
        ([cat, val]) =>
          `<div><span>${esc(cat)}</span><i><b style="width:${Math.round((val / maxCat) * 100)}%"></b></i><strong>${formatRwf(val, true)}</strong></div>`
      )
      .join('');

    const lowCount = co.inventory.filter(i => statusOf(i) !== 'in').length;
    const topUsageItem = [...co.inventory].sort((a, b) => b.issued - a.issued)[0];
    const varianceTotal = co.variances.reduce((s, v) => s + v.qty * v.unitCost, 0);

    document.getElementById('biInfluencers').innerHTML = `
      <div class="influencer"><span>1</span><p><b>${lowCount}</b> item(s) are currently below reorder levels, led by ${lowCount ? `<b>${esc(co.inventory.find(i => statusOf(i) !== 'in')?.name)}</b>` : 'none'}.</p></div>
      <div class="influencer"><span>2</span><p>Highest consumption driver is <b>${esc(topUsageItem?.name || 'N/A')}</b> (${topUsageItem?.issued || 0} units issued).</p></div>
      <div class="influencer"><span>3</span><p>Recorded shrinkage &amp; damage represents <b>${formatRwf(varianceTotal)}</b> across ${co.variances.length} incident(s).</p></div>
    `;

    const canvas = document.getElementById('biTabContent');
    if (activeBiTab === 'overview') {
      canvas.innerHTML = `
        <div class="bi-canvas-grid">
          <div class="bi-mini-stat"><small>TOTAL STOCK VALUE</small><strong>${formatRwf(totalVal)}</strong></div>
          <div class="bi-mini-stat"><small>ACTIVE PURCHASE ORDERS</small><strong>${co.orders.length}</strong></div>
          <div class="bi-mini-stat"><small>GOODS RECEIPTS (GRN)</small><strong>${co.receipts.length}</strong></div>
        </div>
        <p style="margin:0;color:var(--muted);font-size:12.5px">All charts and KPIs above update live across all ${co.inventory.length} items whenever you receive POs, issue stock, or log variances.</p>
      `;
    } else if (activeBiTab === 'movement') {
      const totRec = co.inventory.reduce((s, i) => s + i.received, 0);
      const totIss = co.inventory.reduce((s, i) => s + i.issued, 0);
      const top10 = [...co.inventory].sort((a, b) => b.issued - a.issued).slice(0, 10);
      canvas.innerHTML = `
        <div class="bi-canvas-grid">
          <div class="bi-mini-stat"><small>TOTAL RECEIVED</small><strong>+${totRec} units</strong></div>
          <div class="bi-mini-stat"><small>TOTAL ISSUED</small><strong>−${totIss} units</strong></div>
          <div class="bi-mini-stat"><small>NET FLOW</small><strong>${totRec - totIss >= 0 ? '+' : ''}${totRec - totIss} units</strong></div>
        </div>
        <p style="margin:0 0 10px;font-size:12px;color:var(--muted)">Top 10 fastest-moving items by issued units</p>
        <div class="table-wrap"><table class="wide-table"><thead><tr><th>Item</th><th class="num">Open</th><th class="num">In</th><th class="num">Out</th><th class="num">Close</th></tr></thead><tbody>
          ${top10.map(i => `<tr><td>${esc(i.name)}</td><td class="num">${i.open}</td><td class="num">+${i.received}</td><td class="num">−${i.issued}</td><td class="num"><strong>${closingQty(i)}</strong></td></tr>`).join('')}
        </tbody></table></div>
      `;
    } else if (activeBiTab === 'suppliers') {
      const supMap = {};
      co.orders.forEach(o => {
        supMap[o.supplier] = supMap[o.supplier] || { orders: 0, spend: 0 };
        supMap[o.supplier].orders += 1;
        supMap[o.supplier].spend += orderTotal(o);
      });
      canvas.innerHTML = `<div class="table-wrap"><table class="wide-table"><thead><tr><th>Supplier</th><th class="num">Purchase orders</th><th class="num">Order value</th></tr></thead><tbody>
        ${Object.entries(supMap).map(([s, d]) => `<tr><td><strong>${esc(s)}</strong></td><td class="num">${d.orders}</td><td class="num">${formatRwf(d.spend)}</td></tr>`).join('') || '<tr><td colspan="3">No supplier orders yet.</td></tr>'}
      </tbody></table></div>`;
    } else {
      canvas.innerHTML = `<div class="table-wrap"><table class="wide-table"><thead><tr><th>Incident</th><th>Item</th><th>Reason</th><th class="num">Qty</th><th class="num">Value</th><th>Status</th></tr></thead><tbody>
        ${co.variances.map(v => `<tr><td>${esc(v.id)}</td><td>${esc(v.itemName)}</td><td>${esc(v.reason)}</td><td class="num">−${v.qty}</td><td class="num">${formatRwf(v.qty * v.unitCost)}</td><td><span class="status ${esc(v.status)}">${esc(v.status)}</span></td></tr>`).join('') || '<tr><td colspan="6">No variance incidents.</td></tr>'}
      </tbody></table></div>`;
    }
  }

  document.getElementById('biTabs').addEventListener('click', e => {
    const btn = e.target.closest('[data-bi-tab]');
    if (!btn) return;
    activeBiTab = btn.dataset.biTab;
    document.querySelectorAll('#biTabs button').forEach(b => b.classList.toggle('active', b === btn));
    renderPowerBi();
  });

  document.getElementById('refreshBiBtn').addEventListener('click', () => {
    document.getElementById('biBannerTime').textContent = `Last refreshed at ${new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} · Live sync`;
    renderPowerBi();
    notify('Power BI semantic model synced with workspace transactions.');
  });

  document.getElementById('lineageBtn').addEventListener('click', () => {
    const co = company();
    openModal(
      'Workspace data lineage',
      `<div style="display:grid;gap:12px">
        <div class="card" style="padding:14px"><strong>1. Operational Sources</strong><p style="margin:4px 0 0;color:var(--muted);font-size:12px">Inventory (${co.inventory.length}) · Purchase orders (${co.orders.length}) · Goods received (${co.receipts.length}) · Usage (${co.usageLogs.length}) · Variances (${co.variances.length})</p></div>
        <div class="card" style="padding:14px"><strong>2. Power Query Transformations</strong><p style="margin:4px 0 0;color:var(--muted);font-size:12px">Applied steps: ${esc(querySteps.join(' → '))}</p></div>
        <div class="card" style="padding:14px"><strong>3. Reporting Layer</strong><p style="margin:4px 0 0;color:var(--muted);font-size:12px">Dashboard KPIs · Pivot Tables · Power BI Live Visuals</p></div>
      </div>
      <div class="modal-foot"><button type="button" class="primary" data-close-modal>Close</button></div>`,
      { onMount: root => (root.querySelector('[data-close-modal]').onclick = closeModal) }
    );
  });

  // POWER QUERY ENGINE (with pagination)
  function getQueryDataset(key) {
    const co = company();
    if (key === 'inventory') {
      return {
        name: 'Inventory register',
        icon: '▦',
        columns: ['Item', 'Category', 'Open', 'Received', 'Issued', 'Close', 'Value'],
        rows: co.inventory.map(i => ({
          Item: i.name,
          Category: i.category,
          Open: i.open,
          Received: i.received,
          Issued: i.issued,
          Close: closingQty(i),
          Value: closingValue(i),
          _status: statusOf(i)
        }))
      };
    }
    if (key === 'orders') {
      return {
        name: 'Purchase orders',
        icon: '▧',
        columns: ['Order', 'Supplier', 'Ordered', 'Expected', 'Total', 'Status'],
        rows: co.orders.map(o => ({
          Order: o.id,
          Supplier: o.supplier,
          Ordered: o.orderDate,
          Expected: o.expectedDate,
          Total: orderTotal(o),
          Status: o.status
        }))
      };
    }
    if (key === 'receipts') {
      return {
        name: 'Goods received',
        icon: '♧',
        columns: ['Receipt', 'Reference', 'Supplier', 'Date', 'Value'],
        rows: co.receipts.map(r => ({
          Receipt: r.id,
          Reference: r.poId,
          Supplier: r.supplier,
          Date: r.receivedDate,
          Value: receiptTotal(r)
        }))
      };
    }
    if (key === 'usage') {
      return {
        name: 'Department usage',
        icon: '→',
        columns: ['Date', 'Department', 'Item', 'Qty', 'Value'],
        rows: co.usageLogs.map(u => ({
          Date: u.date,
          Department: u.department,
          Item: u.itemName,
          Qty: u.qty,
          Value: u.qty * u.unitCost
        }))
      };
    }
    return {
      name: 'Missing & damaged',
      icon: '⚠',
      columns: ['ID', 'Date', 'Item', 'Reason', 'Qty', 'Status'],
      rows: co.variances.map(v => ({
        ID: v.id,
        Date: v.date,
        Item: v.itemName,
        Reason: v.reason,
        Qty: v.qty,
        Status: v.status
      }))
    };
  }

  function renderPowerQuery() {
    const keys = ['inventory', 'orders', 'receipts', 'usage', 'variance'];
    document.getElementById('queryItems').innerHTML = keys
      .map(k => {
        const ds = getQueryDataset(k);
        return `<button type="button" class="query-item ${k === activeQueryKey ? 'active' : ''}" data-query-key="${k}">
          <span>${ds.icon}</span><span>${esc(ds.name)}</span><i>${ds.rows.length} rows</i>
        </button>`;
      })
      .join('');

    const ds = getQueryDataset(activeQueryKey);
    const cols = [...ds.columns];
    let rows = ds.rows.map(r => ({ ...r }));

    if (querySteps.includes('Filtered low stock') && activeQueryKey === 'inventory') {
      rows = rows.filter(r => r._status !== 'in');
    }
    if (querySteps.includes('Cleaned text')) {
      rows.forEach(r => {
        Object.keys(r).forEach(k => {
          if (typeof r[k] === 'string') r[k] = r[k].trim();
        });
      });
    }
    if (querySteps.includes('Added status flag') && activeQueryKey === 'inventory') {
      cols.push('Flag');
      rows.forEach(r => {
        r.Flag = r._status === 'in' ? 'OK' : 'REORDER';
      });
    }
    if (querySteps.includes('Sorted descending')) {
      const sortCol = cols.find(c => ['Value', 'Total', 'Qty'].includes(c)) || cols[0];
      rows.sort((a, b) => Number(b[sortCol] || 0) - Number(a[sortCol] || 0));
    }

    document.getElementById('queryNameInput').value = queryCustomName || ds.name;
    document.getElementById('queryFormula').textContent = `= Table.ApplyPipeline(Source("${ds.name}"), {${querySteps.map(s => `"${s}"`).join(', ')}})`;

    document.getElementById('queryStepsList').innerHTML = querySteps
      .map(
        (step, idx) =>
          `<li><span>${esc(step)}</span>${idx > 0 ? `<button type="button" class="step-del" data-del-step="${idx}" title="Remove step">✕</button>` : ''}</li>`
      )
      .join('');

    const pageRows = paginateRows(rows, 'query', 'queryPagination', renderPowerQuery);
    const offset = (paginationState.query.page - 1) * paginationState.query.size;

    document.getElementById('queryTableWrap').innerHTML = `<table>
      <thead><tr><th>#</th>${cols.map(c => `<th>${esc(c)}</th>`).join('')}</tr></thead>
      <tbody>
        ${
          pageRows
            .map(
              (r, idx) =>
                `<tr><td>${offset + idx + 1}</td>${cols.map(c => `<td>${esc(r[c])}</td>`).join('')}</tr>`
            )
            .join('') || `<tr><td colspan="${cols.length + 1}" style="text-align:center;padding:24px;color:var(--muted)">No rows after applied filters.</td></tr>`
        }
      </tbody>
    </table>`;
  }

  document.getElementById('queryItems').addEventListener('click', e => {
    const btn = e.target.closest('[data-query-key]');
    if (!btn) return;
    activeQueryKey = btn.dataset.queryKey;
    queryCustomName = '';
    paginationState.query.page = 1;
    renderPowerQuery();
  });

  document.getElementById('queryActions').addEventListener('click', e => {
    const btn = e.target.closest('[data-qaction]');
    if (!btn) return;
    const act = btn.dataset.qaction;
    if (act === 'reset') {
      querySteps = ['Source', 'Promoted headers', 'Changed type'];
    } else if (act === 'filter-low') {
      if (!querySteps.includes('Filtered low stock')) querySteps.push('Filtered low stock');
    } else if (act === 'sort-desc') {
      if (!querySteps.includes('Sorted descending')) querySteps.push('Sorted descending');
    } else if (act === 'add-col') {
      if (!querySteps.includes('Added status flag')) querySteps.push('Added status flag');
    } else if (act === 'trim') {
      if (!querySteps.includes('Cleaned text')) querySteps.push('Cleaned text');
    }
    paginationState.query.page = 1;
    renderPowerQuery();
  });

  document.getElementById('resetQueryStepsBtn').addEventListener('click', () => {
    querySteps = ['Source', 'Promoted headers', 'Changed type'];
    paginationState.query.page = 1;
    renderPowerQuery();
    notify('Power Query steps reset.');
  });

  document.getElementById('queryStepsList').addEventListener('click', e => {
    const del = e.target.closest('[data-del-step]');
    if (!del) return;
    querySteps.splice(Number(del.dataset.delStep), 1);
    paginationState.query.page = 1;
    renderPowerQuery();
  });

  document.getElementById('applyQuery').addEventListener('click', e => {
    const btn = e.currentTarget;
    const orig = btn.innerHTML;
    btn.innerHTML = '✓&nbsp; Applied';
    renderAll();
    notify('Power Query transformations applied to workspace model.');
    setTimeout(() => (btn.innerHTML = orig), 1500);
  });

  // EXPORTS
  function exportInventoryCsv() {
    const co = company();
    downloadCsv(
      `${co.id}-inventory.csv`,
      ['Item', 'SKU', 'Category', 'Unit', 'Open', 'Received', 'Issued', 'Variance', 'Close', 'Unit Price', 'Closing Value', 'Status'],
      co.inventory.map(i => [i.name, i.id, i.category, i.unit, i.open, i.received, i.issued, i.variance, closingQty(i), i.unitPrice, closingValue(i), statusLabel(statusOf(i))])
    );
  }

  function exportOrdersCsv() {
    const co = company();
    downloadCsv(
      `${co.id}-purchase-orders.csv`,
      ['Order ID', 'Supplier', 'Ordered', 'Expected', 'Total', 'Status'],
      co.orders.map(o => [o.id, o.supplier, o.orderDate, o.expectedDate, orderTotal(o), o.status])
    );
  }

  function exportReceiptsCsv() {
    const co = company();
    downloadCsv(
      `${co.id}-goods-received.csv`,
      ['Receipt ID', 'Reference', 'Supplier', 'Received Date', 'Total Value'],
      co.receipts.map(r => [r.id, r.poId, r.supplier, r.receivedDate, receiptTotal(r)])
    );
  }

  function exportUsageCsv() {
    const co = company();
    downloadCsv(
      `${co.id}-department-usage.csv`,
      ['Date', 'Department', 'Item', 'Qty Issued', 'Value', 'Notes'],
      co.usageLogs.map(u => [u.date, u.department, u.itemName, u.qty, u.qty * u.unitCost, u.notes])
    );
  }

  document.getElementById('globalExport').addEventListener('click', () => {
    if (activePage === 'orders') exportOrdersCsv();
    else if (activePage === 'received') exportReceiptsCsv();
    else if (activePage === 'usage') exportUsageCsv();
    else if (activePage === 'pivot') document.getElementById('exportPivotBtn').click();
    else exportInventoryCsv();
  });

  // KEYBOARD SHORTCUTS
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      closeActiveCombobox();
      if (!modalBackdrop.hidden) closeModal();
      companyDropdown.classList.remove('open');
      setDrawer(false);
    }
  });

  // RENDER ROUTER
  function renderPage(id) {
    if (id === 'dashboard') renderDashboard();
    else if (id === 'inventory') renderInventory();
    else if (id === 'orders') renderOrders();
    else if (id === 'received') renderReceived();
    else if (id === 'usage') renderUsage();
    else if (id === 'variance') renderVariance();
    else if (id === 'rooms') renderRooms();
    else if (id === 'reports') renderReports();
    else if (id === 'admin') renderAdmin();
    else if (id === 'pivot') renderPivot();
    else if (id === 'powerbi') renderPowerBi();
    else if (id === 'query') renderPowerQuery();
  }

  function renderAll() {
    renderCompanySwitcher();
    updateHeaderShell();
    renderAuthOverlay();
    renderPage(activePage);
  }

  renderAll();
})();
