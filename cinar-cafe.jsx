import { useState, useEffect, useRef, useCallback } from "react";

const COLORS = {
  bg: "#0C0B08",
  surface: "#141210",
  card: "#1C1A16",
  cardHover: "#231F1A",
  border: "#2A2520",
  borderGold: "#C9A84C40",
  gold: "#C9A84C",
  goldLight: "#E2C06A",
  goldDim: "#C9A84C80",
  cream: "#F0E8D8",
  creamDim: "#B8AD9A",
  text: "#EDE5D5",
  muted: "#7A7265",
  danger: "#E05252",
  success: "#4CAF7A",
  warning: "#E09B35",
  info: "#5B8FD4",
};

const CATEGORIES = [
  { id: "kahvalti", name: "Kahvaltı", icon: "🍳" },
  { id: "ana", name: "Ana Yemekler", icon: "🍽️" },
  { id: "izgara", name: "Izgara", icon: "🔥" },
  { id: "burger", name: "Burger", icon: "🍔" },
  { id: "pizza", name: "Pizza", icon: "🍕" },
  { id: "salata", name: "Salatalar", icon: "🥗" },
  { id: "tatli", name: "Tatlılar", icon: "🍮" },
  { id: "sicak", name: "Sıcak İçecekler", icon: "☕" },
  { id: "soguk", name: "Soğuk İçecekler", icon: "🥤" },
];

const INITIAL_PRODUCTS = [
  { id: "p1", name: "Serpme Kahvaltı", description: "Peynir çeşitleri, zeytin, domates, salatalık, bal, kaymak, reçel, tereyağı, yumurta", price: 280, categoryId: "kahvalti", preparationArea: "kitchen", isAvailable: true, sortOrder: 1, imageEmoji: "🍳" },
  { id: "p2", name: "Menemen", description: "Domates, biber, yumurta, isteğe bağlı sucuk ile", price: 95, categoryId: "kahvalti", preparationArea: "kitchen", isAvailable: true, sortOrder: 2, imageEmoji: "🍳" },
  { id: "p3", name: "Sucuklu Yumurta", description: "Taze sucuk ile pişirilmiş çırpılmış yumurta", price: 85, categoryId: "kahvalti", preparationArea: "kitchen", isAvailable: true, sortOrder: 3, imageEmoji: "🍳" },
  { id: "p4", name: "Izgara Köfte", description: "El yapımı dana köfte, pilav, ızgara sebze ve cacık ile", price: 185, categoryId: "ana", preparationArea: "kitchen", isAvailable: true, sortOrder: 1, imageEmoji: "🍽️" },
  { id: "p5", name: "Kuzu Şiş", description: "Marine edilmiş kuzu şiş, lavaş, közlenmiş domates ve biber", price: 220, categoryId: "izgara", preparationArea: "kitchen", isAvailable: true, sortOrder: 1, imageEmoji: "🔥" },
  { id: "p6", name: "Tavuk Şiş", description: "Özel baharat ile marine edilmiş tavuk şiş, pilav ve salata", price: 160, categoryId: "izgara", preparationArea: "kitchen", isAvailable: true, sortOrder: 2, imageEmoji: "🔥" },
  { id: "p7", name: "Karışık Izgara", description: "Köfte, tavuk şiş, kuzu kaburga, pilav ve mevsim salata", price: 320, categoryId: "izgara", preparationArea: "kitchen", isAvailable: true, sortOrder: 3, imageEmoji: "🔥" },
  { id: "p8", name: "Klasik Burger", description: "Dana burger, cheddar, marul, domates, özel sos, cips", price: 145, categoryId: "burger", preparationArea: "kitchen", isAvailable: true, sortOrder: 1, imageEmoji: "🍔" },
  { id: "p9", name: "Çınar Özel Burger", description: "Çift dana, karamelize soğan, jambon, cheddar, özel sos, cips", price: 185, categoryId: "burger", preparationArea: "kitchen", isAvailable: true, sortOrder: 2, imageEmoji: "🍔" },
  { id: "p10", name: "Mantar Burger", description: "Sote mantar, karamelize soğan, swiss peyniri, özel sos, cips", price: 155, categoryId: "burger", preparationArea: "kitchen", isAvailable: true, sortOrder: 3, imageEmoji: "🍔" },
  { id: "p11", name: "Karışık Pizza", description: "Domates sos, mozzarella, sucuk, salam, mantar, biber, zeytin", price: 190, categoryId: "pizza", preparationArea: "kitchen", isAvailable: true, sortOrder: 1, imageEmoji: "🍕" },
  { id: "p12", name: "Margarita Pizza", description: "Domates sos, taze mozzarella, fesleğen", price: 155, categoryId: "pizza", preparationArea: "kitchen", isAvailable: true, sortOrder: 2, imageEmoji: "🍕" },
  { id: "p13", name: "Çoban Salata", description: "Domates, salatalık, biber, soğan, maydanoz, zeytinyağı", price: 75, categoryId: "salata", preparationArea: "kitchen", isAvailable: true, sortOrder: 1, imageEmoji: "🥗" },
  { id: "p14", name: "Sezar Salata", description: "Marul, parmesan, kruton, sezar sos, isteğe bağlı tavuk", price: 95, categoryId: "salata", preparationArea: "kitchen", isAvailable: true, sortOrder: 2, imageEmoji: "🥗" },
  { id: "p15", name: "Künefe", description: "Özel tel kadayıf, taze peynir, gül şerbeti, antep fıstığı", price: 120, categoryId: "tatli", preparationArea: "kitchen", isAvailable: true, sortOrder: 1, imageEmoji: "🍮" },
  { id: "p16", name: "Sütlaç", description: "Fırında pişirilmiş geleneksel Türk sütlacı", price: 85, categoryId: "tatli", preparationArea: "kitchen", isAvailable: true, sortOrder: 2, imageEmoji: "🍮" },
  { id: "p17", name: "Baklava", description: "Antep fıstıklı ev yapımı baklava, 3 dilim", price: 110, categoryId: "tatli", preparationArea: "kitchen", isAvailable: true, sortOrder: 3, imageEmoji: "🍮" },
  { id: "p18", name: "Türk Kahvesi", description: "Geleneksel Türk kahvesi, lokum ile", price: 55, categoryId: "sicak", preparationArea: "bar", isAvailable: true, sortOrder: 1, imageEmoji: "☕" },
  { id: "p19", name: "Filtre Kahve", description: "Günlük çekilmiş filtre kahve", price: 65, categoryId: "sicak", preparationArea: "bar", isAvailable: true, sortOrder: 2, imageEmoji: "☕" },
  { id: "p20", name: "Cappuccino", description: "Çift espresso, süt köpüğü", price: 75, categoryId: "sicak", preparationArea: "bar", isAvailable: true, sortOrder: 3, imageEmoji: "☕" },
  { id: "p21", name: "Çay", description: "Demleme çay, ince bel bardak", price: 25, categoryId: "sicak", preparationArea: "bar", isAvailable: true, sortOrder: 4, imageEmoji: "☕" },
  { id: "p22", name: "Limonata", description: "Taze sıkılmış limonata, nane ile", price: 65, categoryId: "soguk", preparationArea: "bar", isAvailable: true, sortOrder: 1, imageEmoji: "🥤" },
  { id: "p23", name: "Ayran", description: "Ev yapımı soğuk ayran", price: 35, categoryId: "soguk", preparationArea: "bar", isAvailable: true, sortOrder: 2, imageEmoji: "🥤" },
  { id: "p24", name: "Meyve Suyu", description: "Taze sıkılmış portakal veya vişne suyu", price: 55, categoryId: "soguk", preparationArea: "bar", isAvailable: true, sortOrder: 3, imageEmoji: "🥤" },
  { id: "p25", name: "Soda Çeşitleri", description: "Maden suyu, kola, fanta, sprite", price: 40, categoryId: "soguk", preparationArea: "bar", isAvailable: true, sortOrder: 4, imageEmoji: "🥤" },
];

const INITIAL_TABLES = [
  { id: "t1", number: 1, name: "Masa 1", capacity: 2 },
  { id: "t2", number: 2, name: "Masa 2", capacity: 4 },
  { id: "t3", number: 3, name: "Masa 3", capacity: 4 },
  { id: "t4", number: 4, name: "Masa 4", capacity: 6 },
  { id: "t5", number: 5, name: "Masa 5", capacity: 2 },
  { id: "t6", number: 6, name: "Masa 6", capacity: 4 },
  { id: "t7", number: 7, name: "Bahçe 1", capacity: 6 },
  { id: "t8", number: 8, name: "Bahçe 2", capacity: 8 },
  { id: "t9", number: 9, name: "VIP Salon", capacity: 10 },
  { id: "t10", number: 10, name: "Teras", capacity: 4 },
];

const ORDER_STATUSES = [
  { key: "pending", label: "Sipariş Alındı", color: COLORS.info },
  { key: "preparing", label: "Hazırlanıyor", color: COLORS.warning },
  { key: "ready", label: "Hazır", color: COLORS.success },
  { key: "served", label: "Servis Edildi", color: "#9B7EC8" },
  { key: "cancelled", label: "İptal Edildi", color: COLORS.danger },
];

const getStatusInfo = (status) => ORDER_STATUSES.find(s => s.key === status) || ORDER_STATUSES[0];

// ─── Utility ───────────────────────────────────────────────────────────────
const generateId = () => Math.random().toString(36).substr(2, 9);
const formatPrice = (p) => `${p.toLocaleString("tr-TR")} ₺`;
const formatTime = (d) => new Date(d).toLocaleTimeString("tr-TR", { hour: "2-digit", minute: "2-digit" });
const formatDate = (d) => new Date(d).toLocaleDateString("tr-TR");

// ─── Styles ────────────────────────────────────────────────────────────────
const S = {
  btn: (variant = "gold", size = "md") => {
    const sizes = { sm: "px-3 py-1.5 text-xs", md: "px-4 py-2 text-sm", lg: "px-6 py-3 text-base" };
    const variants = {
      gold: `background:${COLORS.gold};color:#0C0B08;font-weight:600;border:none;`,
      outline: `background:transparent;color:${COLORS.gold};border:1px solid ${COLORS.gold};`,
      ghost: `background:transparent;color:${COLORS.creamDim};border:1px solid ${COLORS.border};`,
      danger: `background:${COLORS.danger};color:white;border:none;`,
      success: `background:${COLORS.success};color:#0C0B08;border:none;font-weight:600;`,
    };
    return `${variants[variant]} ${sizes[size]} border-radius:8px;cursor:pointer;transition:all .15s;font-family:inherit;`;
  },
};

// ─── Components ────────────────────────────────────────────────────────────
function Badge({ status }) {
  const info = getStatusInfo(status);
  return (
    <span style={{ background: info.color + "25", color: info.color, border: `1px solid ${info.color}50`, padding: "2px 10px", borderRadius: 20, fontSize: 11, fontWeight: 600, letterSpacing: 0.3 }}>
      {info.label}
    </span>
  );
}

function GoldDivider() {
  return <div style={{ height: 1, background: `linear-gradient(90deg, transparent, ${COLORS.gold}50, transparent)`, margin: "16px 0" }} />;
}

function Logo({ size = 28 }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
      <div style={{ width: size, height: size, borderRadius: "50%", border: `2px solid ${COLORS.gold}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: size * 0.5 }}>🌳</div>
      <div>
        <div style={{ color: COLORS.gold, fontWeight: 700, fontSize: size * 0.65, letterSpacing: 1, lineHeight: 1 }}>ÇINAR</div>
        <div style={{ color: COLORS.creamDim, fontSize: size * 0.35, letterSpacing: 2, lineHeight: 1 }}>CAFE RESTORAN</div>
      </div>
    </div>
  );
}

// ─── Customer: Menu Screen ─────────────────────────────────────────────────
function MenuScreen({ tableId, tables, products, categories, onPlaceOrder, existingOrder }) {
  const [activeCat, setActiveCat] = useState("kahvalti");
  const [cart, setCart] = useState([]);
  const [showCart, setShowCart] = useState(false);
  const [orderNote, setOrderNote] = useState("");
  const [placing, setPlacing] = useState(false);
  const [view, setView] = useState("menu"); // menu | cart | confirmation

  const table = tables.find(t => t.id === tableId || t.number === parseInt(tableId));
  const filteredProducts = products.filter(p => p.categoryId === activeCat && p.isAvailable);
  const cartTotal = cart.reduce((sum, i) => sum + i.price * i.qty, 0);
  const cartCount = cart.reduce((sum, i) => sum + i.qty, 0);

  const addToCart = (product) => {
    setCart(prev => {
      const exists = prev.find(i => i.id === product.id);
      if (exists) return prev.map(i => i.id === product.id ? { ...i, qty: i.qty + 1 } : i);
      return [...prev, { ...product, qty: 1, note: "" }];
    });
  };

  const updateQty = (id, delta) => {
    setCart(prev => prev.map(i => i.id === id ? { ...i, qty: Math.max(0, i.qty + delta) } : i).filter(i => i.qty > 0));
  };

  const updateNote = (id, note) => setCart(prev => prev.map(i => i.id === id ? { ...i, note } : i));

  const placeOrder = async () => {
    if (cart.length === 0) return;
    setPlacing(true);
    await new Promise(r => setTimeout(r, 800));
    onPlaceOrder({ tableId: table?.id || tableId, items: cart, note: orderNote, totalAmount: cartTotal });
    setCart([]);
    setOrderNote("");
    setPlacing(false);
    setView("confirmation");
  };

  if (view === "confirmation") {
    return (
      <div style={{ minHeight: "100vh", background: COLORS.bg, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: 24 }}>
        <div style={{ textAlign: "center", maxWidth: 400 }}>
          <div style={{ fontSize: 64, marginBottom: 16 }}>✅</div>
          <h2 style={{ color: COLORS.gold, fontSize: 24, fontWeight: 700, marginBottom: 8 }}>Siparişiniz Alındı!</h2>
          <p style={{ color: COLORS.creamDim, marginBottom: 24 }}>Siparişiniz hazırlanmaya başlandı. Masanıza servis edilecektir.</p>
          <button onClick={() => setView("menu")} style={{ background: COLORS.gold, color: "#0C0B08", border: "none", padding: "12px 32px", borderRadius: 8, fontWeight: 700, cursor: "pointer", fontSize: 15, fontFamily: "inherit" }}>
            Menüye Dön
          </button>
        </div>
      </div>
    );
  }

  if (view === "cart") {
    return (
      <div style={{ minHeight: "100vh", background: COLORS.bg, color: COLORS.text, fontFamily: "Georgia, serif" }}>
        <div style={{ background: COLORS.surface, borderBottom: `1px solid ${COLORS.border}`, padding: "16px 20px", display: "flex", alignItems: "center", gap: 12, position: "sticky", top: 0, zIndex: 50 }}>
          <button onClick={() => setView("menu")} style={{ background: "none", border: "none", color: COLORS.gold, cursor: "pointer", fontSize: 22, padding: 0, lineHeight: 1 }}>←</button>
          <div style={{ flex: 1 }}>
            <div style={{ color: COLORS.gold, fontWeight: 700, fontSize: 16 }}>Sepetim</div>
            <div style={{ color: COLORS.muted, fontSize: 12 }}>{table?.name || `Masa ${tableId}`}</div>
          </div>
        </div>
        <div style={{ padding: "16px 20px", maxWidth: 600, margin: "0 auto" }}>
          {cart.length === 0 ? (
            <div style={{ textAlign: "center", padding: "60px 20px", color: COLORS.muted }}>
              <div style={{ fontSize: 48, marginBottom: 12 }}>🛒</div>
              <p>Sepetiniz boş</p>
              <button onClick={() => setView("menu")} style={{ background: COLORS.gold, color: "#0C0B08", border: "none", padding: "10px 24px", borderRadius: 8, fontWeight: 600, cursor: "pointer", marginTop: 12, fontFamily: "inherit" }}>Menüye Git</button>
            </div>
          ) : (
            <>
              {cart.map(item => (
                <div key={item.id} style={{ background: COLORS.card, border: `1px solid ${COLORS.border}`, borderRadius: 12, padding: 16, marginBottom: 12 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 8 }}>
                    <div>
                      <div style={{ fontWeight: 600, fontSize: 15, color: COLORS.text }}>{item.imageEmoji} {item.name}</div>
                      <div style={{ color: COLORS.gold, fontSize: 14, marginTop: 2 }}>{formatPrice(item.price)} × {item.qty} = {formatPrice(item.price * item.qty)}</div>
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      <button onClick={() => updateQty(item.id, -1)} style={{ width: 28, height: 28, borderRadius: "50%", border: `1px solid ${COLORS.border}`, background: COLORS.surface, color: COLORS.text, cursor: "pointer", fontSize: 16, lineHeight: 1, display: "flex", alignItems: "center", justifyContent: "center" }}>−</button>
                      <span style={{ color: COLORS.cream, fontWeight: 600, minWidth: 20, textAlign: "center" }}>{item.qty}</span>
                      <button onClick={() => updateQty(item.id, 1)} style={{ width: 28, height: 28, borderRadius: "50%", border: `1px solid ${COLORS.gold}`, background: COLORS.gold + "20", color: COLORS.gold, cursor: "pointer", fontSize: 16, lineHeight: 1, display: "flex", alignItems: "center", justifyContent: "center" }}>+</button>
                    </div>
                  </div>
                  <input
                    value={item.note}
                    onChange={e => updateNote(item.id, e.target.value)}
                    placeholder="Not ekle (isteğe bağlı)..."
                    style={{ width: "100%", background: COLORS.surface, border: `1px solid ${COLORS.border}`, borderRadius: 6, padding: "6px 10px", color: COLORS.creamDim, fontSize: 12, boxSizing: "border-box", fontFamily: "inherit", outline: "none" }}
                  />
                </div>
              ))}
              <div style={{ background: COLORS.card, border: `1px solid ${COLORS.borderGold}`, borderRadius: 12, padding: 16, marginBottom: 16 }}>
                <div style={{ color: COLORS.creamDim, fontSize: 13, marginBottom: 6 }}>Sipariş Notu:</div>
                <textarea
                  value={orderNote}
                  onChange={e => setOrderNote(e.target.value)}
                  placeholder="Genel bir notunuz var mı?"
                  rows={2}
                  style={{ width: "100%", background: COLORS.surface, border: `1px solid ${COLORS.border}`, borderRadius: 6, padding: "8px 10px", color: COLORS.creamDim, fontSize: 13, boxSizing: "border-box", resize: "none", fontFamily: "inherit", outline: "none" }}
                />
              </div>
              <GoldDivider />
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 20, padding: "0 4px" }}>
                <span style={{ color: COLORS.creamDim, fontSize: 15 }}>Toplam:</span>
                <span style={{ color: COLORS.gold, fontSize: 20, fontWeight: 700 }}>{formatPrice(cartTotal)}</span>
              </div>
              <button
                onClick={placeOrder}
                disabled={placing}
                style={{ width: "100%", background: COLORS.gold, color: "#0C0B08", border: "none", padding: "16px", borderRadius: 12, fontWeight: 700, fontSize: 16, cursor: placing ? "wait" : "pointer", fontFamily: "inherit", opacity: placing ? 0.7 : 1, transition: "all .2s" }}
              >
                {placing ? "Sipariş Gönderiliyor..." : `Siparişi Ver • ${formatPrice(cartTotal)}`}
              </button>
            </>
          )}
        </div>
      </div>
    );
  }

  return (
    <div style={{ minHeight: "100vh", background: COLORS.bg, color: COLORS.text, fontFamily: "Georgia, serif" }}>
      {/* Header */}
      <div style={{ background: COLORS.surface, borderBottom: `1px solid ${COLORS.borderGold}`, padding: "12px 20px", position: "sticky", top: 0, zIndex: 40 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", maxWidth: 600, margin: "0 auto" }}>
          <Logo size={24} />
          <div style={{ textAlign: "right" }}>
            <div style={{ color: COLORS.gold, fontSize: 11, letterSpacing: 1, textTransform: "uppercase" }}>Masa</div>
            <div style={{ color: COLORS.cream, fontSize: 18, fontWeight: 700, lineHeight: 1.1 }}>{table?.name || `Masa ${tableId}`}</div>
          </div>
        </div>
      </div>

      {/* Hero banner */}
      <div style={{ background: `linear-gradient(180deg, ${COLORS.surface} 0%, ${COLORS.bg} 100%)`, padding: "24px 20px 20px", borderBottom: `1px solid ${COLORS.border}` }}>
        <div style={{ maxWidth: 600, margin: "0 auto", textAlign: "center" }}>
          <div style={{ color: COLORS.gold, fontSize: 11, letterSpacing: 3, textTransform: "uppercase", marginBottom: 4 }}>Hoş Geldiniz</div>
          <div style={{ color: COLORS.cream, fontSize: 22, fontWeight: 700, letterSpacing: 1 }}>Dijital Menü</div>
          <div style={{ color: COLORS.muted, fontSize: 12, marginTop: 4 }}>İstediğiniz ürünleri seçip siparişinizi verin</div>
        </div>
      </div>

      {/* Categories */}
      <div style={{ background: COLORS.surface, borderBottom: `1px solid ${COLORS.border}`, position: "sticky", top: 53, zIndex: 30, overflowX: "auto" }}>
        <div style={{ display: "flex", gap: 0, padding: "0 12px", maxWidth: 600, margin: "0 auto" }}>
          {CATEGORIES.filter(c => products.some(p => p.categoryId === c.id && p.isAvailable)).map(cat => (
            <button
              key={cat.id}
              onClick={() => setActiveCat(cat.id)}
              style={{
                background: "none", border: "none", cursor: "pointer", padding: "12px 12px 10px",
                color: activeCat === cat.id ? COLORS.gold : COLORS.muted,
                borderBottom: activeCat === cat.id ? `2px solid ${COLORS.gold}` : "2px solid transparent",
                fontFamily: "inherit", fontSize: 12, fontWeight: activeCat === cat.id ? 600 : 400,
                whiteSpace: "nowrap", transition: "all .15s", flexShrink: 0
              }}
            >
              <span style={{ marginRight: 4 }}>{cat.icon}</span>{cat.name}
            </button>
          ))}
        </div>
      </div>

      {/* Products */}
      <div style={{ padding: "16px 16px 100px", maxWidth: 600, margin: "0 auto" }}>
        <div style={{ color: COLORS.muted, fontSize: 11, letterSpacing: 2, textTransform: "uppercase", marginBottom: 12, paddingLeft: 4 }}>
          {CATEGORIES.find(c => c.id === activeCat)?.name}
        </div>
        {filteredProducts.length === 0 ? (
          <div style={{ textAlign: "center", padding: "40px 20px", color: COLORS.muted }}>Bu kategoride ürün bulunmuyor.</div>
        ) : (
          filteredProducts.map(product => {
            const inCart = cart.find(i => i.id === product.id);
            return (
              <div key={product.id} style={{ background: COLORS.card, border: `1px solid ${COLORS.border}`, borderRadius: 12, padding: 16, marginBottom: 10, transition: "all .15s" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                  <div style={{ flex: 1, paddingRight: 12 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
                      <span style={{ fontSize: 20 }}>{product.imageEmoji}</span>
                      <span style={{ fontWeight: 600, fontSize: 15, color: COLORS.text }}>{product.name}</span>
                    </div>
                    <p style={{ color: COLORS.muted, fontSize: 12, lineHeight: 1.5, margin: "0 0 8px" }}>{product.description}</p>
                    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      <span style={{ color: COLORS.gold, fontWeight: 700, fontSize: 16 }}>{formatPrice(product.price)}</span>
                      <span style={{ background: product.preparationArea === "kitchen" ? COLORS.warning + "20" : COLORS.info + "20", color: product.preparationArea === "kitchen" ? COLORS.warning : COLORS.info, fontSize: 10, padding: "1px 6px", borderRadius: 4, fontWeight: 500 }}>
                        {product.preparationArea === "kitchen" ? "Mutfak" : "Bar"}
                      </span>
                    </div>
                  </div>
                  <div>
                    {inCart ? (
                      <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                        <button onClick={() => updateQty(product.id, -1)} style={{ width: 30, height: 30, borderRadius: "50%", border: `1px solid ${COLORS.border}`, background: COLORS.surface, color: COLORS.text, cursor: "pointer", fontSize: 16, display: "flex", alignItems: "center", justifyContent: "center" }}>−</button>
                        <span style={{ color: COLORS.gold, fontWeight: 700, minWidth: 20, textAlign: "center" }}>{inCart.qty}</span>
                        <button onClick={() => addToCart(product)} style={{ width: 30, height: 30, borderRadius: "50%", border: `1px solid ${COLORS.gold}`, background: COLORS.gold, color: "#0C0B08", cursor: "pointer", fontSize: 16, fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center" }}>+</button>
                      </div>
                    ) : (
                      <button onClick={() => addToCart(product)} style={{ background: COLORS.gold + "15", border: `1px solid ${COLORS.gold}50`, color: COLORS.gold, padding: "8px 16px", borderRadius: 8, cursor: "pointer", fontSize: 13, fontWeight: 600, fontFamily: "inherit", whiteSpace: "nowrap" }}>
                        + Ekle
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Cart FAB */}
      {cartCount > 0 && (
        <div style={{ position: "fixed", bottom: 20, left: "50%", transform: "translateX(-50%)", zIndex: 50, width: "calc(100% - 32px)", maxWidth: 568 }}>
          <button
            onClick={() => setView("cart")}
            style={{ width: "100%", background: COLORS.gold, color: "#0C0B08", border: "none", padding: "16px 24px", borderRadius: 12, fontWeight: 700, fontSize: 15, cursor: "pointer", fontFamily: "inherit", display: "flex", justifyContent: "space-between", alignItems: "center", boxShadow: `0 8px 32px ${COLORS.gold}40` }}
          >
            <span style={{ background: "#0C0B0820", borderRadius: 6, padding: "2px 8px", fontSize: 13 }}>{cartCount} ürün</span>
            <span>Sepetimi Gör</span>
            <span style={{ fontWeight: 700 }}>{formatPrice(cartTotal)}</span>
          </button>
        </div>
      )}
    </div>
  );
}

// ─── Order Status View (for customers to track) ────────────────────────────
function OrderStatusView({ order, onBack }) {
  const status = getStatusInfo(order.status);
  const steps = ["pending", "preparing", "ready", "served"];
  const currentStep = steps.indexOf(order.status);

  return (
    <div style={{ minHeight: "100vh", background: COLORS.bg, color: COLORS.text, fontFamily: "Georgia, serif", padding: 20 }}>
      <div style={{ maxWidth: 500, margin: "0 auto" }}>
        <button onClick={onBack} style={{ background: "none", border: "none", color: COLORS.gold, cursor: "pointer", fontSize: 14, padding: 0, marginBottom: 20 }}>← Geri</button>
        <Logo size={24} />
        <GoldDivider />
        <div style={{ textAlign: "center", marginBottom: 24 }}>
          <div style={{ fontSize: 48, marginBottom: 8 }}>
            {order.status === "served" ? "✅" : order.status === "cancelled" ? "❌" : order.status === "ready" ? "🔔" : "👨‍🍳"}
          </div>
          <h2 style={{ color: status.color, fontSize: 20, fontWeight: 700, marginBottom: 4 }}>{status.label}</h2>
          <div style={{ color: COLORS.muted, fontSize: 13 }}>Sipariş #{order.id.substr(-6).toUpperCase()}</div>
        </div>

        {order.status !== "cancelled" && (
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 24, position: "relative" }}>
            {steps.map((step, i) => {
              const s = getStatusInfo(step);
              const done = i <= currentStep;
              return (
                <div key={step} style={{ flex: 1, textAlign: "center", position: "relative" }}>
                  {i < steps.length - 1 && (
                    <div style={{ position: "absolute", top: 14, left: "50%", width: "100%", height: 2, background: i < currentStep ? COLORS.gold : COLORS.border, zIndex: 0 }} />
                  )}
                  <div style={{ width: 28, height: 28, borderRadius: "50%", background: done ? COLORS.gold : COLORS.surface, border: `2px solid ${done ? COLORS.gold : COLORS.border}`, margin: "0 auto 4px", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, position: "relative", zIndex: 1 }}>
                    {done ? "✓" : ""}
                  </div>
                  <div style={{ fontSize: 9, color: done ? COLORS.gold : COLORS.muted, lineHeight: 1.2 }}>{s.label}</div>
                </div>
              );
            })}
          </div>
        )}

        <div style={{ background: COLORS.card, border: `1px solid ${COLORS.border}`, borderRadius: 12, padding: 16 }}>
          <div style={{ color: COLORS.muted, fontSize: 11, letterSpacing: 1, textTransform: "uppercase", marginBottom: 12 }}>Sipariş Detayları</div>
          {order.items.map((item, i) => (
            <div key={i} style={{ display: "flex", justifyContent: "space-between", marginBottom: 8, fontSize: 14 }}>
              <span style={{ color: COLORS.creamDim }}>{item.qty}x {item.name}</span>
              <span style={{ color: COLORS.gold }}>{formatPrice(item.price * item.qty)}</span>
            </div>
          ))}
          <GoldDivider />
          <div style={{ display: "flex", justifyContent: "space-between", fontWeight: 700 }}>
            <span style={{ color: COLORS.creamDim }}>Toplam</span>
            <span style={{ color: COLORS.gold, fontSize: 18 }}>{formatPrice(order.totalAmount)}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Admin: Login ──────────────────────────────────────────────────────────
function AdminLogin({ onLogin }) {
  const [creds, setCreds] = useState({ username: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const USERS = [
    { username: "admin", password: "admin123", role: "admin", name: "Yönetici" },
    { username: "mutfak", password: "kitchen1", role: "kitchen", name: "Mutfak" },
    { username: "bar", password: "bar123", role: "bar", name: "Bar" },
    { username: "garson", password: "waiter1", role: "waiter", name: "Garson" },
  ];

  const login = async () => {
    setLoading(true);
    setError("");
    await new Promise(r => setTimeout(r, 600));
    const user = USERS.find(u => u.username === creds.username && u.password === creds.password);
    if (user) onLogin(user);
    else setError("Kullanıcı adı veya şifre hatalı.");
    setLoading(false);
  };

  return (
    <div style={{ minHeight: "100vh", background: COLORS.bg, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "Georgia, serif" }}>
      <div style={{ width: "100%", maxWidth: 380, padding: 20 }}>
        <div style={{ textAlign: "center", marginBottom: 32 }}>
          <Logo size={36} />
          <div style={{ color: COLORS.muted, fontSize: 13, marginTop: 8, letterSpacing: 1 }}>YÖNETİM PANELİ</div>
        </div>
        <div style={{ background: COLORS.card, border: `1px solid ${COLORS.borderGold}`, borderRadius: 16, padding: 28 }}>
          <div style={{ marginBottom: 16 }}>
            <label style={{ color: COLORS.creamDim, fontSize: 12, display: "block", marginBottom: 6, letterSpacing: 0.5 }}>KULLANICI ADI</label>
            <input
              value={creds.username}
              onChange={e => setCreds(p => ({ ...p, username: e.target.value }))}
              onKeyDown={e => e.key === "Enter" && login()}
              style={{ width: "100%", background: COLORS.surface, border: `1px solid ${COLORS.border}`, borderRadius: 8, padding: "10px 14px", color: COLORS.text, fontSize: 14, boxSizing: "border-box", fontFamily: "inherit", outline: "none" }}
              placeholder="admin"
            />
          </div>
          <div style={{ marginBottom: 20 }}>
            <label style={{ color: COLORS.creamDim, fontSize: 12, display: "block", marginBottom: 6, letterSpacing: 0.5 }}>ŞİFRE</label>
            <input
              type="password"
              value={creds.password}
              onChange={e => setCreds(p => ({ ...p, password: e.target.value }))}
              onKeyDown={e => e.key === "Enter" && login()}
              style={{ width: "100%", background: COLORS.surface, border: `1px solid ${COLORS.border}`, borderRadius: 8, padding: "10px 14px", color: COLORS.text, fontSize: 14, boxSizing: "border-box", fontFamily: "inherit", outline: "none" }}
              placeholder="••••••••"
            />
          </div>
          {error && <div style={{ color: COLORS.danger, fontSize: 12, marginBottom: 12, textAlign: "center" }}>{error}</div>}
          <button
            onClick={login}
            disabled={loading}
            style={{ width: "100%", background: COLORS.gold, color: "#0C0B08", border: "none", padding: "12px", borderRadius: 10, fontWeight: 700, fontSize: 15, cursor: loading ? "wait" : "pointer", fontFamily: "inherit" }}
          >
            {loading ? "Giriş Yapılıyor..." : "Giriş Yap"}
          </button>
          <div style={{ marginTop: 16, padding: 12, background: COLORS.surface, borderRadius: 8, fontSize: 11, color: COLORS.muted, lineHeight: 1.6 }}>
            <div style={{ color: COLORS.gold, marginBottom: 4, fontWeight: 600 }}>Demo Hesaplar:</div>
            admin / admin123 • mutfak / kitchen1 • bar / bar123 • garson / waiter1
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Admin: Dashboard ──────────────────────────────────────────────────────
function AdminDashboard({ user, orders, products, tables, categories, onUpdateOrder, onUpdateProduct, onAddProduct, onDeleteProduct, onUpdateTable, onAddTable, onDeleteTable, onLogout }) {
  const [section, setSection] = useState("orders");
  const [showAddProduct, setShowAddProduct] = useState(false);
  const [editProduct, setEditProduct] = useState(null);

  const pendingOrders = orders.filter(o => o.status === "pending");
  const activeOrders = orders.filter(o => ["pending", "preparing"].includes(o.status));
  const todayOrders = orders.filter(o => new Date(o.createdAt).toDateString() === new Date().toDateString());
  const dailyRevenue = todayOrders.filter(o => o.status !== "cancelled").reduce((sum, o) => sum + o.totalAmount, 0);

  const navItems = [
    { key: "orders", label: "Siparişler", icon: "📋" },
    { key: "menu", label: "Menü", icon: "🍽️" },
    { key: "tables", label: "Masalar", icon: "🪑" },
    ...(user.role === "admin" ? [{ key: "pos", label: "POS / Kasa", icon: "💳" }] : []),
  ];

  const allowedSections = {
    admin: ["orders", "menu", "tables", "pos"],
    kitchen: ["orders"],
    bar: ["orders"],
    waiter: ["orders", "tables"],
  };

  const allowed = allowedSections[user.role] || ["orders"];

  return (
    <div style={{ minHeight: "100vh", background: COLORS.bg, color: COLORS.text, fontFamily: "Georgia, serif", display: "flex", flexDirection: "column" }}>
      {/* Top nav */}
      <div style={{ background: COLORS.surface, borderBottom: `1px solid ${COLORS.borderGold}`, padding: "10px 20px", display: "flex", alignItems: "center", justifyContent: "space-between", position: "sticky", top: 0, zIndex: 50 }}>
        <Logo size={22} />
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <span style={{ color: COLORS.muted, fontSize: 12 }}>{user.name} • {user.role}</span>
          {pendingOrders.length > 0 && (
            <span style={{ background: COLORS.danger, color: "white", borderRadius: "50%", width: 20, height: 20, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 700 }}>{pendingOrders.length}</span>
          )}
          <button onClick={onLogout} style={{ background: "none", border: `1px solid ${COLORS.border}`, color: COLORS.muted, padding: "4px 10px", borderRadius: 6, cursor: "pointer", fontSize: 12, fontFamily: "inherit" }}>Çıkış</button>
        </div>
      </div>

      {/* Section tabs */}
      <div style={{ background: COLORS.surface, borderBottom: `1px solid ${COLORS.border}`, display: "flex", overflowX: "auto" }}>
        {navItems.filter(n => allowed.includes(n.key)).map(item => (
          <button
            key={item.key}
            onClick={() => setSection(item.key)}
            style={{ padding: "10px 20px", background: "none", border: "none", borderBottom: section === item.key ? `2px solid ${COLORS.gold}` : "2px solid transparent", color: section === item.key ? COLORS.gold : COLORS.muted, cursor: "pointer", fontFamily: "inherit", fontSize: 13, fontWeight: section === item.key ? 600 : 400, whiteSpace: "nowrap" }}
          >
            {item.icon} {item.label}
          </button>
        ))}
      </div>

      {/* Content */}
      <div style={{ flex: 1, padding: 20, maxWidth: 1100, width: "100%", margin: "0 auto", boxSizing: "border-box" }}>
        {section === "orders" && <OrdersSection orders={orders} tables={tables} products={products} onUpdateOrder={onUpdateOrder} userRole={user.role} />}
        {section === "menu" && user.role === "admin" && <MenuSection products={products} categories={categories} onUpdateProduct={onUpdateProduct} onAddProduct={onAddProduct} onDeleteProduct={onDeleteProduct} />}
        {section === "tables" && <TablesSection tables={tables} orders={orders} onUpdateTable={onUpdateTable} onAddTable={onAddTable} onDeleteTable={onDeleteTable} userRole={user.role} />}
        {section === "pos" && user.role === "admin" && <PosSection orders={orders} dailyRevenue={dailyRevenue} />}
      </div>
    </div>
  );
}

function StatCard({ label, value, color = COLORS.gold, sub }) {
  return (
    <div style={{ background: COLORS.card, border: `1px solid ${COLORS.border}`, borderRadius: 12, padding: "16px 20px" }}>
      <div style={{ color: COLORS.muted, fontSize: 11, letterSpacing: 1, textTransform: "uppercase", marginBottom: 6 }}>{label}</div>
      <div style={{ color: color, fontSize: 28, fontWeight: 700, lineHeight: 1 }}>{value}</div>
      {sub && <div style={{ color: COLORS.muted, fontSize: 11, marginTop: 4 }}>{sub}</div>}
    </div>
  );
}

// ─── Orders Section ────────────────────────────────────────────────────────
function OrdersSection({ orders, tables, products, onUpdateOrder, userRole }) {
  const [filter, setFilter] = useState("active");

  const filtered = orders.filter(o => {
    if (userRole === "kitchen") return o.items.some(i => i.preparationArea === "kitchen") && ["pending", "preparing"].includes(o.status);
    if (userRole === "bar") return o.items.some(i => i.preparationArea === "bar") && ["pending", "preparing"].includes(o.status);
    if (filter === "active") return ["pending", "preparing"].includes(o.status);
    if (filter === "ready") return o.status === "ready";
    if (filter === "completed") return ["served", "cancelled"].includes(o.status);
    return true;
  }).sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

  const pendingCount = orders.filter(o => o.status === "pending").length;
  const activeCount = orders.filter(o => ["pending", "preparing"].includes(o.status)).length;
  const todayRevenue = orders.filter(o => o.status !== "cancelled" && new Date(o.createdAt).toDateString() === new Date().toDateString()).reduce((s, o) => s + o.totalAmount, 0);

  return (
    <div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))", gap: 12, marginBottom: 20 }}>
        <StatCard label="Bekleyen" value={pendingCount} color={COLORS.danger} />
        <StatCard label="Aktif" value={activeCount} color={COLORS.warning} />
        <StatCard label="Tüm Siparişler" value={orders.length} />
        <StatCard label="Günlük Ciro" value={formatPrice(todayRevenue)} color={COLORS.success} />
      </div>

      {(userRole === "admin" || userRole === "waiter") && (
        <div style={{ display: "flex", gap: 8, marginBottom: 16, flexWrap: "wrap" }}>
          {[["active", "Aktif"], ["ready", "Hazır"], ["completed", "Tamamlanan"], ["all", "Tümü"]].map(([key, label]) => (
            <button key={key} onClick={() => setFilter(key)} style={{ background: filter === key ? COLORS.gold : "transparent", color: filter === key ? "#0C0B08" : COLORS.muted, border: `1px solid ${filter === key ? COLORS.gold : COLORS.border}`, padding: "6px 14px", borderRadius: 20, cursor: "pointer", fontSize: 12, fontFamily: "inherit", fontWeight: filter === key ? 600 : 400 }}>
              {label}
            </button>
          ))}
        </div>
      )}

      {filtered.length === 0 ? (
        <div style={{ textAlign: "center", padding: "60px 20px", color: COLORS.muted }}>
          <div style={{ fontSize: 40, marginBottom: 8 }}>📋</div>
          <div>Bu filtre için sipariş yok.</div>
        </div>
      ) : (
        <div style={{ display: "grid", gap: 12 }}>
          {filtered.map(order => {
            const table = tables.find(t => t.id === order.tableId);
            return (
              <div key={order.id} style={{ background: COLORS.card, border: `1px solid ${order.status === "pending" ? COLORS.danger + "60" : COLORS.border}`, borderRadius: 12, padding: 16 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 12, flexWrap: "wrap", gap: 8 }}>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: 16, color: COLORS.gold }}>{table?.name || `Masa ${order.tableId}`}</div>
                    <div style={{ color: COLORS.muted, fontSize: 11, marginTop: 2 }}>{formatTime(order.createdAt)} • #{order.id.substr(-6).toUpperCase()}</div>
                  </div>
                  <Badge status={order.status} />
                </div>

                <div style={{ marginBottom: 12 }}>
                  {order.items.map((item, i) => (
                    <div key={i} style={{ display: "flex", justifyContent: "space-between", fontSize: 13, padding: "4px 0", borderBottom: `1px solid ${COLORS.border}` }}>
                      <div style={{ color: COLORS.creamDim }}>
                        <span style={{ color: COLORS.gold, fontWeight: 600 }}>{item.qty}x</span> {item.name}
                        {item.note && <span style={{ color: COLORS.muted, fontSize: 11 }}> — {item.note}</span>}
                        <span style={{ background: item.preparationArea === "kitchen" ? COLORS.warning + "20" : COLORS.info + "20", color: item.preparationArea === "kitchen" ? COLORS.warning : COLORS.info, fontSize: 9, padding: "1px 4px", borderRadius: 3, marginLeft: 4 }}>
                          {item.preparationArea === "kitchen" ? "M" : "B"}
                        </span>
                      </div>
                      <div style={{ color: COLORS.gold }}>{formatPrice(item.price * item.qty)}</div>
                    </div>
                  ))}
                </div>

                {order.note && (
                  <div style={{ background: COLORS.surface, borderRadius: 6, padding: "6px 10px", fontSize: 12, color: COLORS.muted, marginBottom: 10 }}>
                    📝 {order.note}
                  </div>
                )}

                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 8 }}>
                  <span style={{ color: COLORS.gold, fontWeight: 700, fontSize: 17 }}>{formatPrice(order.totalAmount)}</span>
                  <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                    {order.status === "pending" && (
                      <button onClick={() => onUpdateOrder(order.id, "preparing")} style={{ background: COLORS.warning + "20", border: `1px solid ${COLORS.warning}50`, color: COLORS.warning, padding: "5px 12px", borderRadius: 6, cursor: "pointer", fontSize: 12, fontFamily: "inherit" }}>Hazırlanıyor</button>
                    )}
                    {order.status === "preparing" && (
                      <button onClick={() => onUpdateOrder(order.id, "ready")} style={{ background: COLORS.success + "20", border: `1px solid ${COLORS.success}50`, color: COLORS.success, padding: "5px 12px", borderRadius: 6, cursor: "pointer", fontSize: 12, fontFamily: "inherit" }}>Hazır</button>
                    )}
                    {order.status === "ready" && (
                      <button onClick={() => onUpdateOrder(order.id, "served")} style={{ background: "#9B7EC820", border: "1px solid #9B7EC850", color: "#9B7EC8", padding: "5px 12px", borderRadius: 6, cursor: "pointer", fontSize: 12, fontFamily: "inherit" }}>Servis Et</button>
                    )}
                    {!["served", "cancelled"].includes(order.status) && (
                      <button onClick={() => onUpdateOrder(order.id, "cancelled")} style={{ background: COLORS.danger + "15", border: `1px solid ${COLORS.danger}40`, color: COLORS.danger, padding: "5px 12px", borderRadius: 6, cursor: "pointer", fontSize: 12, fontFamily: "inherit" }}>İptal</button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

// ─── Menu Management ───────────────────────────────────────────────────────
function MenuSection({ products, categories, onUpdateProduct, onAddProduct, onDeleteProduct }) {
  const [filterCat, setFilterCat] = useState("all");
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState(null);
  const emptyForm = { name: "", description: "", price: "", categoryId: "kahvalti", preparationArea: "kitchen", isAvailable: true, imageEmoji: "🍽️", sortOrder: 1 };
  const [form, setForm] = useState(emptyForm);

  const filtered = products.filter(p => filterCat === "all" || p.categoryId === filterCat);

  const openEdit = (product) => {
    setForm({ ...product, price: String(product.price) });
    setEditId(product.id);
    setShowForm(true);
  };

  const openAdd = () => {
    setForm(emptyForm);
    setEditId(null);
    setShowForm(true);
  };

  const save = () => {
    if (!form.name || !form.price) return;
    const data = { ...form, price: parseFloat(form.price) || 0 };
    if (editId) onUpdateProduct(editId, data);
    else onAddProduct(data);
    setShowForm(false);
  };

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16, flexWrap: "wrap", gap: 8 }}>
        <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
          <button onClick={() => setFilterCat("all")} style={{ background: filterCat === "all" ? COLORS.gold : "transparent", color: filterCat === "all" ? "#0C0B08" : COLORS.muted, border: `1px solid ${filterCat === "all" ? COLORS.gold : COLORS.border}`, padding: "5px 12px", borderRadius: 20, cursor: "pointer", fontSize: 11, fontFamily: "inherit" }}>Tümü</button>
          {CATEGORIES.map(c => (
            <button key={c.id} onClick={() => setFilterCat(c.id)} style={{ background: filterCat === c.id ? COLORS.gold : "transparent", color: filterCat === c.id ? "#0C0B08" : COLORS.muted, border: `1px solid ${filterCat === c.id ? COLORS.gold : COLORS.border}`, padding: "5px 10px", borderRadius: 20, cursor: "pointer", fontSize: 11, fontFamily: "inherit" }}>
              {c.icon} {c.name}
            </button>
          ))}
        </div>
        <button onClick={openAdd} style={{ background: COLORS.gold, color: "#0C0B08", border: "none", padding: "8px 16px", borderRadius: 8, cursor: "pointer", fontWeight: 600, fontSize: 13, fontFamily: "inherit" }}>+ Ürün Ekle</button>
      </div>

      {showForm && (
        <div style={{ background: COLORS.card, border: `1px solid ${COLORS.borderGold}`, borderRadius: 12, padding: 20, marginBottom: 16 }}>
          <div style={{ fontWeight: 600, color: COLORS.gold, marginBottom: 14 }}>{editId ? "Ürünü Düzenle" : "Yeni Ürün Ekle"}</div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 12 }}>
            <div>
              <label style={{ color: COLORS.muted, fontSize: 11, display: "block", marginBottom: 4 }}>Ürün Adı*</label>
              <input value={form.name} onChange={e => setForm(p => ({ ...p, name: e.target.value }))} style={{ width: "100%", background: COLORS.surface, border: `1px solid ${COLORS.border}`, borderRadius: 6, padding: "8px 10px", color: COLORS.text, fontSize: 13, boxSizing: "border-box", fontFamily: "inherit", outline: "none" }} />
            </div>
            <div>
              <label style={{ color: COLORS.muted, fontSize: 11, display: "block", marginBottom: 4 }}>Fiyat (₺)*</label>
              <input type="number" value={form.price} onChange={e => setForm(p => ({ ...p, price: e.target.value }))} style={{ width: "100%", background: COLORS.surface, border: `1px solid ${COLORS.border}`, borderRadius: 6, padding: "8px 10px", color: COLORS.text, fontSize: 13, boxSizing: "border-box", fontFamily: "inherit", outline: "none" }} />
            </div>
          </div>
          <div style={{ marginBottom: 12 }}>
            <label style={{ color: COLORS.muted, fontSize: 11, display: "block", marginBottom: 4 }}>Açıklama</label>
            <textarea value={form.description} onChange={e => setForm(p => ({ ...p, description: e.target.value }))} rows={2} style={{ width: "100%", background: COLORS.surface, border: `1px solid ${COLORS.border}`, borderRadius: 6, padding: "8px 10px", color: COLORS.text, fontSize: 13, boxSizing: "border-box", resize: "none", fontFamily: "inherit", outline: "none" }} />
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12, marginBottom: 12 }}>
            <div>
              <label style={{ color: COLORS.muted, fontSize: 11, display: "block", marginBottom: 4 }}>Kategori</label>
              <select value={form.categoryId} onChange={e => setForm(p => ({ ...p, categoryId: e.target.value }))} style={{ width: "100%", background: COLORS.surface, border: `1px solid ${COLORS.border}`, borderRadius: 6, padding: "8px 10px", color: COLORS.text, fontSize: 13, fontFamily: "inherit", outline: "none" }}>
                {CATEGORIES.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
              </select>
            </div>
            <div>
              <label style={{ color: COLORS.muted, fontSize: 11, display: "block", marginBottom: 4 }}>Hazırlama Alanı</label>
              <select value={form.preparationArea} onChange={e => setForm(p => ({ ...p, preparationArea: e.target.value }))} style={{ width: "100%", background: COLORS.surface, border: `1px solid ${COLORS.border}`, borderRadius: 6, padding: "8px 10px", color: COLORS.text, fontSize: 13, fontFamily: "inherit", outline: "none" }}>
                <option value="kitchen">Mutfak</option>
                <option value="bar">Bar</option>
              </select>
            </div>
            <div>
              <label style={{ color: COLORS.muted, fontSize: 11, display: "block", marginBottom: 4 }}>Emoji</label>
              <input value={form.imageEmoji} onChange={e => setForm(p => ({ ...p, imageEmoji: e.target.value }))} style={{ width: "100%", background: COLORS.surface, border: `1px solid ${COLORS.border}`, borderRadius: 6, padding: "8px 10px", color: COLORS.text, fontSize: 13, boxSizing: "border-box", fontFamily: "inherit", outline: "none" }} />
            </div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 16 }}>
            <input type="checkbox" id="avail" checked={form.isAvailable} onChange={e => setForm(p => ({ ...p, isAvailable: e.target.checked }))} />
            <label htmlFor="avail" style={{ color: COLORS.creamDim, fontSize: 13 }}>Satışta mevcut</label>
          </div>
          <div style={{ display: "flex", gap: 8 }}>
            <button onClick={save} style={{ background: COLORS.gold, color: "#0C0B08", border: "none", padding: "8px 20px", borderRadius: 8, cursor: "pointer", fontWeight: 600, fontSize: 13, fontFamily: "inherit" }}>Kaydet</button>
            <button onClick={() => setShowForm(false)} style={{ background: "transparent", color: COLORS.muted, border: `1px solid ${COLORS.border}`, padding: "8px 16px", borderRadius: 8, cursor: "pointer", fontSize: 13, fontFamily: "inherit" }}>İptal</button>
          </div>
        </div>
      )}

      <div style={{ display: "grid", gap: 10 }}>
        {filtered.map(product => (
          <div key={product.id} style={{ background: COLORS.card, border: `1px solid ${COLORS.border}`, borderRadius: 10, padding: "12px 16px", display: "flex", justifyContent: "space-between", alignItems: "center", opacity: product.isAvailable ? 1 : 0.5 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12, flex: 1 }}>
              <span style={{ fontSize: 24 }}>{product.imageEmoji}</span>
              <div>
                <div style={{ fontWeight: 600, fontSize: 14, color: COLORS.text }}>{product.name}</div>
                <div style={{ color: COLORS.muted, fontSize: 11 }}>{CATEGORIES.find(c => c.id === product.categoryId)?.name} • {product.preparationArea === "kitchen" ? "Mutfak" : "Bar"} • {!product.isAvailable && "• Tükendi"}</div>
              </div>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <span style={{ color: COLORS.gold, fontWeight: 700 }}>{formatPrice(product.price)}</span>
              <button onClick={() => onUpdateProduct(product.id, { isAvailable: !product.isAvailable })} style={{ background: product.isAvailable ? COLORS.success + "20" : COLORS.danger + "20", border: `1px solid ${product.isAvailable ? COLORS.success : COLORS.danger}40`, color: product.isAvailable ? COLORS.success : COLORS.danger, padding: "4px 10px", borderRadius: 6, cursor: "pointer", fontSize: 11, fontFamily: "inherit" }}>
                {product.isAvailable ? "Mevcut" : "Tükendi"}
              </button>
              <button onClick={() => openEdit(product)} style={{ background: "transparent", border: `1px solid ${COLORS.border}`, color: COLORS.creamDim, padding: "4px 10px", borderRadius: 6, cursor: "pointer", fontSize: 11, fontFamily: "inherit" }}>Düzenle</button>
              <button onClick={() => onDeleteProduct(product.id)} style={{ background: "transparent", border: `1px solid ${COLORS.danger}40`, color: COLORS.danger, padding: "4px 8px", borderRadius: 6, cursor: "pointer", fontSize: 11, fontFamily: "inherit" }}>Sil</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Tables Section with QR ────────────────────────────────────────────────
function TablesSection({ tables, orders, onUpdateTable, onAddTable, onDeleteTable, userRole }) {
  const [showQR, setShowQR] = useState(null);
  const [showAdd, setShowAdd] = useState(false);
  const [form, setForm] = useState({ number: "", name: "", capacity: 4 });

  const getTableStatus = (tableId) => {
    const active = orders.filter(o => o.tableId === tableId && ["pending", "preparing", "ready"].includes(o.status));
    if (active.length === 0) return "Boş";
    const hasReady = active.some(o => o.status === "ready");
    if (hasReady) return "Hazır";
    return "Dolu";
  };

  const getStatusColor = (status) => {
    if (status === "Boş") return COLORS.muted;
    if (status === "Hazır") return COLORS.success;
    return COLORS.warning;
  };

  const QRCode = ({ url, tableName }) => {
    const size = 200;
    const modules = 25;
    const cellSize = Math.floor(size / modules);
    // Generate a simple pattern based on URL hash for visual effect
    const hash = url.split("").reduce((a, c) => ((a << 5) - a + c.charCodeAt(0)) | 0, 0);
    const cells = [];
    for (let r = 0; r < modules; r++) {
      for (let c = 0; c < modules; c++) {
        const isCorner = (r < 7 && c < 7) || (r < 7 && c >= modules - 7) || (r >= modules - 7 && c < 7);
        const isInnerCorner = (r >= 2 && r < 5 && c >= 2 && c < 5) || (r >= 2 && r < 5 && c >= modules - 5 && c < modules - 2) || (r >= modules - 5 && r < modules - 2 && c >= 2 && c < 5);
        const borderCorner = isCorner && !isInnerCorner;
        const seed = (r * modules + c + Math.abs(hash)) % 3;
        const filled = isInnerCorner || borderCorner || (seed === 0 && !isCorner);
        if (filled) cells.push({ r, c });
      }
    }

    return (
      <div style={{ textAlign: "center" }}>
        <div style={{ background: "white", padding: 12, borderRadius: 8, display: "inline-block", marginBottom: 12 }}>
          <svg width={size} height={size} style={{ display: "block" }}>
            {cells.map((cell, i) => (
              <rect key={i} x={cell.c * cellSize} y={cell.r * cellSize} width={cellSize - 1} height={cellSize - 1} fill="#0C0B08" />
            ))}
          </svg>
        </div>
        <div style={{ color: COLORS.gold, fontWeight: 700, marginBottom: 4 }}>{tableName}</div>
        <div style={{ color: COLORS.muted, fontSize: 11, wordBreak: "break-all", marginBottom: 12 }}>{url}</div>
        <div style={{ color: COLORS.creamDim, fontSize: 12, background: COLORS.surface, padding: "8px 12px", borderRadius: 6 }}>
          QR kodu ekran görüntüsü alarak veya yazdırarak kullanabilirsiniz.
        </div>
      </div>
    );
  };

  return (
    <div>
      {showQR && (
        <div style={{ position: "fixed", inset: 0, background: "#000000CC", zIndex: 100, display: "flex", alignItems: "center", justifyContent: "center", padding: 20 }}>
          <div style={{ background: COLORS.card, border: `1px solid ${COLORS.borderGold}`, borderRadius: 16, padding: 28, maxWidth: 340, width: "100%" }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 20 }}>
              <span style={{ color: COLORS.gold, fontWeight: 600 }}>QR Kodu</span>
              <button onClick={() => setShowQR(null)} style={{ background: "none", border: "none", color: COLORS.muted, cursor: "pointer", fontSize: 18 }}>✕</button>
            </div>
            <QRCode url={`${window.location.origin}?table=${showQR.number}&view=menu`} tableName={showQR.name} />
          </div>
        </div>
      )}

      {userRole === "admin" && (
        <div style={{ marginBottom: 16 }}>
          {showAdd ? (
            <div style={{ background: COLORS.card, border: `1px solid ${COLORS.borderGold}`, borderRadius: 12, padding: 16, marginBottom: 12 }}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10, marginBottom: 12 }}>
                <div>
                  <label style={{ color: COLORS.muted, fontSize: 11, display: "block", marginBottom: 4 }}>Masa No</label>
                  <input type="number" value={form.number} onChange={e => setForm(p => ({ ...p, number: e.target.value }))} style={{ width: "100%", background: COLORS.surface, border: `1px solid ${COLORS.border}`, borderRadius: 6, padding: "8px 10px", color: COLORS.text, fontSize: 13, boxSizing: "border-box", fontFamily: "inherit", outline: "none" }} />
                </div>
                <div>
                  <label style={{ color: COLORS.muted, fontSize: 11, display: "block", marginBottom: 4 }}>Masa Adı</label>
                  <input value={form.name} onChange={e => setForm(p => ({ ...p, name: e.target.value }))} style={{ width: "100%", background: COLORS.surface, border: `1px solid ${COLORS.border}`, borderRadius: 6, padding: "8px 10px", color: COLORS.text, fontSize: 13, boxSizing: "border-box", fontFamily: "inherit", outline: "none" }} />
                </div>
                <div>
                  <label style={{ color: COLORS.muted, fontSize: 11, display: "block", marginBottom: 4 }}>Kapasite</label>
                  <input type="number" value={form.capacity} onChange={e => setForm(p => ({ ...p, capacity: parseInt(e.target.value) }))} style={{ width: "100%", background: COLORS.surface, border: `1px solid ${COLORS.border}`, borderRadius: 6, padding: "8px 10px", color: COLORS.text, fontSize: 13, boxSizing: "border-box", fontFamily: "inherit", outline: "none" }} />
                </div>
              </div>
              <div style={{ display: "flex", gap: 8 }}>
                <button onClick={() => { onAddTable(form); setShowAdd(false); setForm({ number: "", name: "", capacity: 4 }); }} style={{ background: COLORS.gold, color: "#0C0B08", border: "none", padding: "8px 16px", borderRadius: 8, cursor: "pointer", fontWeight: 600, fontSize: 13, fontFamily: "inherit" }}>Ekle</button>
                <button onClick={() => setShowAdd(false)} style={{ background: "transparent", color: COLORS.muted, border: `1px solid ${COLORS.border}`, padding: "8px 12px", borderRadius: 8, cursor: "pointer", fontSize: 13, fontFamily: "inherit" }}>İptal</button>
              </div>
            </div>
          ) : (
            <button onClick={() => setShowAdd(true)} style={{ background: COLORS.gold, color: "#0C0B08", border: "none", padding: "8px 16px", borderRadius: 8, cursor: "pointer", fontWeight: 600, fontSize: 13, fontFamily: "inherit", marginBottom: 12 }}>+ Masa Ekle</button>
          )}
        </div>
      )}

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: 12 }}>
        {tables.map(table => {
          const status = getTableStatus(table.id);
          const statusColor = getStatusColor(status);
          const activeOrders = orders.filter(o => o.tableId === table.id && ["pending", "preparing", "ready"].includes(o.status));
          return (
            <div key={table.id} style={{ background: COLORS.card, border: `1px solid ${status !== "Boş" ? statusColor + "50" : COLORS.border}`, borderRadius: 12, padding: 16 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 8 }}>
                <div>
                  <div style={{ fontWeight: 700, fontSize: 18, color: COLORS.gold }}>{table.name}</div>
                  <div style={{ color: COLORS.muted, fontSize: 11 }}>👥 {table.capacity} kişi</div>
                </div>
                <span style={{ background: statusColor + "20", color: statusColor, fontSize: 10, padding: "2px 8px", borderRadius: 10, fontWeight: 600 }}>{status}</span>
              </div>
              {activeOrders.length > 0 && (
                <div style={{ color: COLORS.creamDim, fontSize: 11, marginBottom: 8 }}>
                  {activeOrders.length} aktif sipariş • {formatPrice(activeOrders.reduce((s, o) => s + o.totalAmount, 0))}
                </div>
              )}
              <div style={{ display: "flex", gap: 6 }}>
                <button onClick={() => setShowQR(table)} style={{ flex: 1, background: COLORS.gold + "15", border: `1px solid ${COLORS.gold}40`, color: COLORS.gold, padding: "6px 0", borderRadius: 6, cursor: "pointer", fontSize: 11, fontFamily: "inherit" }}>QR Kod</button>
                {userRole === "admin" && (
                  <button onClick={() => onDeleteTable(table.id)} style={{ background: "transparent", border: `1px solid ${COLORS.danger}30`, color: COLORS.danger, padding: "6px 8px", borderRadius: 6, cursor: "pointer", fontSize: 11, fontFamily: "inherit" }}>Sil</button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ─── POS / Cash Register Integration ──────────────────────────────────────
function PosSection({ orders, dailyRevenue }) {
  const [posConfig, setPosConfig] = useState({ provider: "Mock POS", apiUrl: "https://pos.example.com/api", apiKey: "", branchId: "CINAR-001", enabled: false });
  const [lastExport, setLastExport] = useState(null);
  const [webhookLog, setWebhookLog] = useState([]);

  const exportJSON = () => {
    const data = {
      exportedAt: new Date().toISOString(),
      restaurant: "Çınar Cafe Restoran",
      branchId: posConfig.branchId,
      orders: orders.map(o => ({
        id: o.id,
        tableId: o.tableId,
        status: o.status,
        items: o.items,
        totalAmount: o.totalAmount,
        createdAt: o.createdAt,
      }))
    };
    setLastExport(JSON.stringify(data, null, 2));

    // Log mock webhook call
    setWebhookLog(prev => [{
      id: generateId(),
      time: new Date().toISOString(),
      endpoint: posConfig.apiUrl + "/orders/sync",
      status: posConfig.enabled ? "200 OK (Mock)" : "Disabled",
      payload: `${orders.length} sipariş`,
    }, ...prev.slice(0, 9)]);
  };

  return (
    <div>
      <div style={{ background: COLORS.card, border: `1px solid ${COLORS.borderGold}`, borderRadius: 12, padding: 20, marginBottom: 20 }}>
        <div style={{ color: COLORS.gold, fontWeight: 700, marginBottom: 4 }}>POS / Kasa Entegrasyonu</div>
        <div style={{ color: COLORS.muted, fontSize: 12, marginBottom: 16 }}>
          Gerçek kasa entegrasyonu için aşağıdaki ayarları yapılandırın. Şu anda Mock POS modu aktif.
        </div>
        <div style={{ background: COLORS.warning + "15", border: `1px solid ${COLORS.warning}30`, borderRadius: 8, padding: 10, marginBottom: 16, fontSize: 12, color: COLORS.warning }}>
          TODO: Gerçek POS entegrasyonu için posIntegration.ts dosyasında PosAdapter'i implement edin.
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 12 }}>
          {[["provider", "POS Sağlayıcı"], ["apiUrl", "API URL"], ["apiKey", "API Key"], ["branchId", "Şube ID"]].map(([key, label]) => (
            <div key={key}>
              <label style={{ color: COLORS.muted, fontSize: 11, display: "block", marginBottom: 4 }}>{label}</label>
              <input
                value={posConfig[key]}
                onChange={e => setPosConfig(p => ({ ...p, [key]: e.target.value }))}
                type={key === "apiKey" ? "password" : "text"}
                style={{ width: "100%", background: COLORS.surface, border: `1px solid ${COLORS.border}`, borderRadius: 6, padding: "8px 10px", color: COLORS.text, fontSize: 13, boxSizing: "border-box", fontFamily: "inherit", outline: "none" }}
              />
            </div>
          ))}
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 16 }}>
          <input type="checkbox" id="posEnabled" checked={posConfig.enabled} onChange={e => setPosConfig(p => ({ ...p, enabled: e.target.checked }))} />
          <label htmlFor="posEnabled" style={{ color: COLORS.creamDim, fontSize: 13 }}>Entegrasyonu Etkinleştir (Mock Mode)</label>
        </div>

        <div style={{ display: "flex", gap: 8 }}>
          <button onClick={exportJSON} style={{ background: COLORS.gold, color: "#0C0B08", border: "none", padding: "8px 16px", borderRadius: 8, cursor: "pointer", fontWeight: 600, fontSize: 13, fontFamily: "inherit" }}>Siparişleri JSON Dışa Aktar</button>
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
        <StatCard label="Günlük Ciro" value={formatPrice(dailyRevenue)} color={COLORS.success} />
        <StatCard label="Toplam Sipariş" value={orders.length} />
      </div>

      {lastExport && (
        <div style={{ marginTop: 16, background: COLORS.card, border: `1px solid ${COLORS.border}`, borderRadius: 12, padding: 16 }}>
          <div style={{ color: COLORS.gold, fontWeight: 600, marginBottom: 8, fontSize: 13 }}>Son JSON Export:</div>
          <pre style={{ color: COLORS.creamDim, fontSize: 11, overflow: "auto", maxHeight: 200, margin: 0, lineHeight: 1.5 }}>{lastExport.substr(0, 500)}...</pre>
        </div>
      )}

      {webhookLog.length > 0 && (
        <div style={{ marginTop: 16, background: COLORS.card, border: `1px solid ${COLORS.border}`, borderRadius: 12, padding: 16 }}>
          <div style={{ color: COLORS.gold, fontWeight: 600, marginBottom: 10, fontSize: 13 }}>Webhook Log:</div>
          {webhookLog.map(log => (
            <div key={log.id} style={{ display: "flex", gap: 10, marginBottom: 6, fontSize: 11, alignItems: "center" }}>
              <span style={{ color: COLORS.muted }}>{formatTime(log.time)}</span>
              <span style={{ color: COLORS.success }}>{log.status}</span>
              <span style={{ color: COLORS.creamDim }}>{log.endpoint}</span>
              <span style={{ color: COLORS.muted }}>• {log.payload}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ─── Kitchen/Bar Ticket Screen ─────────────────────────────────────────────
function TicketScreen({ area, orders, tables, onUpdateOrder }) {
  const areaLabel = area === "kitchen" ? "Mutfak" : "Bar";
  const areaColor = area === "kitchen" ? COLORS.warning : COLORS.info;

  const tickets = orders.filter(o =>
    ["pending", "preparing"].includes(o.status) &&
    o.items.some(i => i.preparationArea === area)
  ).sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));

  const print = (orderId) => {
    const el = document.getElementById(`ticket-${orderId}`);
    if (!el) return;
    const w = window.open("", "_blank", "width=320,height=600");
    w.document.write(`<html><head><style>
      body { font-family: monospace; font-size: 14px; padding: 10px; background: white; color: black; }
      .divider { border-top: 1px dashed black; margin: 6px 0; }
      .header { text-align: center; font-weight: bold; margin-bottom: 8px; }
      .item { display: flex; justify-content: space-between; margin: 4px 0; }
      .note { font-size: 12px; color: #555; margin-left: 8px; }
      @media print { button { display: none; } }
    </style></head><body>${el.innerHTML}<br><button onclick="window.print()">Yazdır</button></body></html>`);
    w.document.close();
  };

  return (
    <div style={{ minHeight: "100vh", background: COLORS.bg, color: COLORS.text, fontFamily: "monospace", padding: 20 }}>
      <div style={{ borderBottom: `2px solid ${areaColor}`, paddingBottom: 16, marginBottom: 20, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div>
          <div style={{ color: areaColor, fontSize: 20, fontWeight: 700 }}>🖨️ {areaLabel} Ekranı</div>
          <div style={{ color: COLORS.muted, fontSize: 12 }}>Çınar Cafe Restoran</div>
        </div>
        <div style={{ color: areaColor, fontSize: 24, fontWeight: 700 }}>{tickets.length} Bilet</div>
      </div>

      {tickets.length === 0 ? (
        <div style={{ textAlign: "center", padding: "60px 20px", color: COLORS.muted }}>
          <div style={{ fontSize: 48, marginBottom: 8 }}>✅</div>
          <div>Bekleyen {areaLabel.toLowerCase()} siparişi yok.</div>
        </div>
      ) : (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 16 }}>
          {tickets.map(order => {
            const table = tables.find(t => t.id === order.tableId);
            const areaItems = order.items.filter(i => i.preparationArea === area);
            return (
              <div key={order.id} style={{ background: "#FFFEF0", color: "#000", border: `2px solid ${areaColor}`, borderRadius: 8, padding: 16, fontSize: 13 }}>
                <div id={`ticket-${order.id}`}>
                  <div style={{ textAlign: "center", fontWeight: 700, borderBottom: "1px dashed #000", paddingBottom: 8, marginBottom: 8 }}>
                    <div>ÇINAR CAFE RESTORAN</div>
                    <div style={{ fontSize: 11 }}>{areaLabel.toUpperCase()} BİLETİ</div>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6, fontSize: 12 }}>
                    <span>Masa: <strong>{table?.name || order.tableId}</strong></span>
                    <span>{formatTime(order.createdAt)}</span>
                  </div>
                  <div style={{ borderTop: "1px dashed #000", borderBottom: "1px dashed #000", padding: "8px 0", margin: "6px 0" }}>
                    {areaItems.map((item, i) => (
                      <div key={i} style={{ marginBottom: 6 }}>
                        <div style={{ display: "flex", justifyContent: "space-between", fontWeight: 700 }}>
                          <span>{item.qty}x {item.name}</span>
                        </div>
                        {item.note && <div style={{ fontSize: 11, color: "#555", marginLeft: 16 }}>⚠️ {item.note}</div>}
                      </div>
                    ))}
                  </div>
                  {order.note && <div style={{ fontSize: 11, borderTop: "1px dashed #000", marginTop: 6, paddingTop: 6 }}>Not: {order.note}</div>}
                  <div style={{ textAlign: "center", fontSize: 11, marginTop: 8 }}>#{order.id.substr(-6).toUpperCase()}</div>
                </div>
                <div style={{ display: "flex", gap: 6, marginTop: 10 }}>
                  <button onClick={() => print(order.id)} style={{ flex: 1, background: areaColor, color: "#0C0B08", border: "none", padding: "6px 0", borderRadius: 4, cursor: "pointer", fontSize: 11, fontWeight: 600, fontFamily: "inherit" }}>🖨️ Yazdır</button>
                  <button onClick={() => onUpdateOrder(order.id, order.status === "pending" ? "preparing" : "ready")} style={{ flex: 1, background: COLORS.success + "20", border: `1px solid ${COLORS.success}50`, color: COLORS.success, padding: "6px 0", borderRadius: 4, cursor: "pointer", fontSize: 11, fontFamily: "monospace" }}>
                    {order.status === "pending" ? "▶ Başla" : "✓ Hazır"}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

// ─── Main App ──────────────────────────────────────────────────────────────
export default function App() {
  const [products, setProducts] = useState(INITIAL_PRODUCTS);
  const [tables, setTables] = useState(INITIAL_TABLES);
  const [orders, setOrders] = useState([]);
  const [adminUser, setAdminUser] = useState(null);
  const [currentView, setCurrentView] = useState("landing");
  const [currentTableId, setCurrentTableId] = useState(null);
  const [currentOrderId, setCurrentOrderId] = useState(null);

  // Seed some sample orders
  useEffect(() => {
    const sampleOrders = [
      {
        id: generateId(), tableId: "t3", status: "preparing", totalAmount: 445, note: "Az tuzlu",
        createdAt: new Date(Date.now() - 20 * 60000).toISOString(),
        items: [
          { id: "p5", name: "Kuzu Şiş", price: 220, qty: 1, preparationArea: "kitchen", note: "" },
          { id: "p18", name: "Türk Kahvesi", price: 55, qty: 2, preparationArea: "bar", note: "Orta şeker" },
          { id: "p13", name: "Çoban Salata", price: 75, qty: 1, preparationArea: "kitchen", note: "" },
        ]
      },
      {
        id: generateId(), tableId: "t1", status: "pending", totalAmount: 240, note: "",
        createdAt: new Date(Date.now() - 5 * 60000).toISOString(),
        items: [
          { id: "p8", name: "Klasik Burger", price: 145, qty: 1, preparationArea: "kitchen", note: "Soğansız" },
          { id: "p22", name: "Limonata", price: 65, qty: 1, preparationArea: "bar", note: "" },
          { id: "p23", name: "Ayran", price: 35, qty: 1, preparationArea: "bar", note: "" },
        ]
      },
    ];
    setOrders(sampleOrders);
  }, []);

  // Navigation helpers
  const goToMenu = (tableId) => { setCurrentTableId(tableId); setCurrentView("menu"); };
  const goToAdmin = () => setCurrentView("admin-login");
  const goToKitchen = () => setCurrentView("kitchen");
  const goToBar = () => setCurrentView("bar");

  const placeOrder = (orderData) => {
    const newOrder = { ...orderData, id: generateId(), status: "pending", createdAt: new Date().toISOString() };
    setOrders(prev => [newOrder, ...prev]);
    setCurrentOrderId(newOrder.id);
  };

  const updateOrder = (orderId, status) => {
    setOrders(prev => prev.map(o => o.id === orderId ? { ...o, status } : o));
  };

  const updateProduct = (id, data) => setProducts(prev => prev.map(p => p.id === id ? { ...p, ...data } : p));
  const addProduct = (data) => setProducts(prev => [...prev, { ...data, id: generateId() }]);
  const deleteProduct = (id) => setProducts(prev => prev.filter(p => p.id !== id));
  const updateTable = (id, data) => setTables(prev => prev.map(t => t.id === id ? { ...t, ...data } : t));
  const addTable = (data) => setTables(prev => [...prev, { ...data, id: generateId(), number: parseInt(data.number) }]);
  const deleteTable = (id) => setTables(prev => prev.filter(t => t.id !== id));

  // Route to specific views
  if (currentView === "menu") {
    const order = currentOrderId ? orders.find(o => o.id === currentOrderId) : null;
    if (order && order.status !== "pending") {
      return <OrderStatusView order={order} onBack={() => { setCurrentOrderId(null); }} />;
    }
    return <MenuScreen tableId={currentTableId} tables={tables} products={products} categories={CATEGORIES} onPlaceOrder={placeOrder} existingOrder={order} />;
  }

  if (currentView === "admin-login") {
    if (adminUser) {
      if (adminUser.role === "kitchen") return <TicketScreen area="kitchen" orders={orders} tables={tables} onUpdateOrder={updateOrder} />;
      if (adminUser.role === "bar") return <TicketScreen area="bar" orders={orders} tables={tables} onUpdateOrder={updateOrder} />;
      return (
        <AdminDashboard
          user={adminUser} orders={orders} products={products} tables={tables} categories={CATEGORIES}
          onUpdateOrder={updateOrder} onUpdateProduct={updateProduct} onAddProduct={addProduct} onDeleteProduct={deleteProduct}
          onUpdateTable={updateTable} onAddTable={addTable} onDeleteTable={deleteTable}
          onLogout={() => { setAdminUser(null); setCurrentView("landing"); }}
        />
      );
    }
    return <AdminLogin onLogin={(user) => { setAdminUser(user); }} />;
  }

  if (currentView === "kitchen") {
    return <TicketScreen area="kitchen" orders={orders} tables={tables} onUpdateOrder={updateOrder} />;
  }

  if (currentView === "bar") {
    return <TicketScreen area="bar" orders={orders} tables={tables} onUpdateOrder={updateOrder} />;
  }

  // Landing page
  return (
    <div style={{ minHeight: "100vh", background: COLORS.bg, color: COLORS.text, fontFamily: "Georgia, serif" }}>
      {/* Hero */}
      <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: 24, textAlign: "center", background: `radial-gradient(ellipse at center, ${COLORS.surface} 0%, ${COLORS.bg} 70%)` }}>
        <div style={{ marginBottom: 32 }}>
          <div style={{ fontSize: 56, marginBottom: 16 }}>🌳</div>
          <div style={{ color: COLORS.gold, fontSize: 11, letterSpacing: 4, textTransform: "uppercase", marginBottom: 8 }}>Hoş Geldiniz</div>
          <h1 style={{ color: COLORS.cream, fontSize: "clamp(28px, 6vw, 48px)", fontWeight: 700, letterSpacing: 2, margin: 0, lineHeight: 1.1 }}>ÇINAR</h1>
          <h2 style={{ color: COLORS.goldDim, fontSize: "clamp(14px, 3vw, 22px)", fontWeight: 400, letterSpacing: 4, margin: "4px 0 0", textTransform: "uppercase" }}>Cafe Restoran</h2>
          <div style={{ width: 60, height: 1, background: COLORS.gold, margin: "20px auto" }} />
          <p style={{ color: COLORS.muted, fontSize: 14, maxWidth: 400, lineHeight: 1.7 }}>Masanızdan dijital menüye göz atın, siparişinizi verin ve keyfinize bakın.</p>
        </div>

        {/* Table Selection */}
        <div style={{ background: COLORS.card, border: `1px solid ${COLORS.borderGold}`, borderRadius: 16, padding: 28, maxWidth: 440, width: "100%", marginBottom: 24 }}>
          <div style={{ color: COLORS.gold, fontSize: 13, fontWeight: 600, marginBottom: 16, letterSpacing: 1 }}>MASANIZI SEÇİN</div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 8, marginBottom: 16 }}>
            {tables.map(table => (
              <button key={table.id} onClick={() => goToMenu(table.id)} style={{ background: COLORS.surface, border: `1px solid ${COLORS.border}`, borderRadius: 8, padding: "10px 4px", cursor: "pointer", textAlign: "center", transition: "all .15s", fontFamily: "inherit" }}
                onMouseEnter={e => { e.target.style.borderColor = COLORS.gold; e.target.style.background = COLORS.gold + "15"; }}
                onMouseLeave={e => { e.target.style.borderColor = COLORS.border; e.target.style.background = COLORS.surface; }}
              >
                <div style={{ color: COLORS.gold, fontWeight: 700, fontSize: 14 }}>{table.number}</div>
                <div style={{ color: COLORS.muted, fontSize: 9, lineHeight: 1.2, marginTop: 2 }}>{table.name}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Staff Links */}
        <div style={{ display: "flex", gap: 10, flexWrap: "wrap", justifyContent: "center" }}>
          <button onClick={goToAdmin} style={{ background: "transparent", border: `1px solid ${COLORS.border}`, color: COLORS.muted, padding: "8px 16px", borderRadius: 8, cursor: "pointer", fontSize: 12, fontFamily: "inherit" }}>⚙️ Yönetim Paneli</button>
          <button onClick={goToKitchen} style={{ background: "transparent", border: `1px solid ${COLORS.warning}40`, color: COLORS.warning, padding: "8px 16px", borderRadius: 8, cursor: "pointer", fontSize: 12, fontFamily: "inherit" }}>👨‍🍳 Mutfak Ekranı</button>
          <button onClick={goToBar} style={{ background: "transparent", border: `1px solid ${COLORS.info}40`, color: COLORS.info, padding: "8px 16px", borderRadius: 8, cursor: "pointer", fontSize: 12, fontFamily: "inherit" }}>🍹 Bar Ekranı</button>
        </div>

        <div style={{ marginTop: 40, color: COLORS.muted, fontSize: 10, letterSpacing: 2 }}>ÇINAR CAFE RESTORAN • DİJİTAL SİPARİŞ SİSTEMİ</div>
      </div>
    </div>
  );
}
