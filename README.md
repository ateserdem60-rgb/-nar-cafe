# 🌳 Çınar Cafe Restoran — Dijital Sipariş Sistemi

Lüks restoran QR menü ve masa sipariş yönetim sistemi.

---

## 🖥️ Sistem Mimarisi

Bu sistem, **tek bir React uygulaması** olarak tasarlanmış olup iki ana arayüz içerir:

| Arayüz | Açıklama |
|--------|----------|
| **Müşteri Menüsü** | QR kod ile açılan dijital menü |
| **Yönetim Paneli** | Sipariş, menü ve masa yönetimi |
| **Mutfak Ekranı** | Mutfak siparişleri ve bilet yazdırma |
| **Bar Ekranı** | Bar siparişleri ve bilet yazdırma |

---

## 🚀 Kurulum (Tam Stack Sürüm)

Tam üretim sürümü için aşağıdaki teknolojiler önerilir:

```bash
# Bağımlılıkları yükle
npm install

# Ortam değişkenlerini ayarla
cp .env.example .env.local

# Veritabanını oluştur
npx prisma migrate dev --name init

# Seed verilerini yükle
npx prisma db seed

# Geliştirme sunucusunu başlat
npm run dev
```

### Gerekli Ortam Değişkenleri

```env
DATABASE_URL="postgresql://user:password@localhost:5432/cinar_cafe"
NEXTAUTH_SECRET="güvenli-bir-secret-buraya"
NEXTAUTH_URL="http://localhost:3000"
```

---

## 💾 Veritabanı Şeması (Prisma)

```prisma
model User {
  id        String   @id @default(cuid())
  username  String   @unique
  password  String   // bcrypt hash
  role      Role     @default(WAITER)
  name      String
  createdAt DateTime @default(now())
}

enum Role { ADMIN KITCHEN BAR WAITER }

model Table {
  id       String  @id @default(cuid())
  number   Int     @unique
  name     String
  capacity Int     @default(4)
  orders   Order[]
}

model Category {
  id       String    @id @default(cuid())
  name     String
  icon     String
  sortOrder Int      @default(0)
  products Product[]
}

model Product {
  id              String   @id @default(cuid())
  name            String
  description     String
  price           Decimal
  imageUrl        String?
  imageEmoji      String?
  categoryId      String
  category        Category @relation(fields: [categoryId], references: [id])
  preparationArea String   // "kitchen" | "bar"
  isAvailable     Boolean  @default(true)
  sortOrder       Int      @default(0)
  orderItems      OrderItem[]
}

model Order {
  id          String      @id @default(cuid())
  tableId     String
  table       Table       @relation(fields: [tableId], references: [id])
  status      OrderStatus @default(PENDING)
  totalAmount Decimal
  note        String?
  items       OrderItem[]
  tickets     Ticket[]
  posLogs     PosIntegrationLog[]
  createdAt   DateTime    @default(now())
  updatedAt   DateTime    @updatedAt
}

enum OrderStatus { PENDING PREPARING READY SERVED CANCELLED }

model OrderItem {
  id              String  @id @default(cuid())
  orderId         String
  order           Order   @relation(fields: [orderId], references: [id])
  productId       String
  product         Product @relation(fields: [productId], references: [id])
  quantity        Int
  unitPrice       Decimal
  note            String?
  preparationArea String  // "kitchen" | "bar"
}

model Ticket {
  id        String       @id @default(cuid())
  orderId   String
  order     Order        @relation(fields: [orderId], references: [id])
  type      TicketType   // KITCHEN | BAR
  status    TicketStatus @default(PENDING)
  printedAt DateTime?
  createdAt DateTime     @default(now())
}

enum TicketType { KITCHEN BAR }
enum TicketStatus { PENDING PRINTED COMPLETED CANCELLED }

model PosIntegrationLog {
  id        String   @id @default(cuid())
  orderId   String
  order     Order    @relation(fields: [orderId], references: [id])
  provider  String
  endpoint  String
  payload   Json
  response  Json?
  status    Int
  createdAt DateTime @default(now())
}
```

---

## 🔐 Admin Giriş Bilgileri

| Kullanıcı | Şifre | Rol | Erişim |
|-----------|-------|-----|--------|
| `admin` | `admin123` | Yönetici | Tüm özellikler |
| `mutfak` | `kitchen1` | Mutfak | Sadece mutfak siparişleri |
| `bar` | `bar123` | Bar | Sadece bar siparişleri |
| `garson` | `waiter1` | Garson | Siparişler ve masalar |

---

## 📱 QR Kod Masa Kullanımı

Her masa için QR kod şu URL'yi içermelidir:

```
https://sizin-domain.com/menu?table=MASA_NUMARASI
```

**Örnek:**
- Masa 1: `https://cafe.example.com/menu?table=1`
- VIP Salon: `https://cafe.example.com/menu?table=9`

### QR Kod Oluşturma Adımları:
1. Yönetim Paneli'ne giriş yapın (`/admin`)
2. **Masalar** sekmesine gidin
3. İlgili masanın **"QR Kod"** butonuna tıklayın
4. QR kodu ekran görüntüsü alın veya PDF olarak kaydedin
5. Yazdırarak masaya yapıştırın

---

## 🍽️ Sipariş Akışı

```
Müşteri QR Okur
       ↓
   Menü Açılır (masa numarası otomatik)
       ↓
   Ürün Seçer + Sepete Ekler
       ↓
   Sipariş Verir
       ↓
   ┌───────────────────┐
   │  SİPARİŞ ALINDI   │
   └───────────────────┘
       ↓ (Admin veya otomatik)
   ┌───────────────────┬─────────────────┐
   │  MUTFAK BİLETİ    │   BAR BİLETİ    │
   │  (yemekler)       │   (içecekler)   │
   └───────────────────┴─────────────────┘
       ↓
   HAZIRLANIYIR
       ↓
   HAZIR
       ↓
   SERVİS EDİLDİ
```

---

## 🖨️ Mutfak / Bar Yazıcı İş Akışı

### Mutfak Ekranına Erişim:
```
/admin/kitchen
veya yönetim panelinden: "Mutfak Ekranı" butonu
```

### Bar Ekranına Erişim:
```
/admin/bar
veya yönetim panelinden: "Bar Ekranı" butonu
```

### Yazdırma:
- Her bilet için **"🖨️ Yazdır"** butonuna tıklayın
- Tarayıcı yazdırma ekranı açılır
- 58mm veya 80mm termal yazıcı ile uyumludur
- ESC/POS entegrasyonu için `posIntegration.ts`'e bakın

### Bilet İçeriği:
```
═══════════════════════
  ÇINAR CAFE RESTORAN
    MUTFAK BİLETİ
───────────────────────
Masa: Masa 3    20:45
───────────────────────
2x Kuzu Şiş
   ⚠️ Az tuzlu
1x Karışık Izgara
═══════════════════════
#A1B2C3
```

---

## 💳 POS / Kasa Entegrasyonu

### Mevcut Durum (Mock Mode):
Sistem şu anda Mock POS modu ile çalışmaktadır. Gerçek entegrasyon için:

```typescript
// lib/posIntegration.ts

interface PosAdapter {
  sendOrder(order: Order): Promise<PosResponse>;
  cancelOrder(orderId: string): Promise<void>;
  syncMenu(products: Product[]): Promise<void>;
}

// TODO: Gerçek POS adaptörünü buraya implemente edin
class RealPosAdapter implements PosAdapter {
  constructor(
    private apiUrl: string,
    private apiKey: string,
    private branchId: string
  ) {}

  async sendOrder(order: Order): Promise<PosResponse> {
    // TODO: POS sağlayıcısının API'sine istek at
    const response = await fetch(`${this.apiUrl}/orders`, {
      method: "POST",
      headers: { 
        "Authorization": `Bearer ${this.apiKey}`,
        "X-Branch-ID": this.branchId
      },
      body: JSON.stringify(this.mapOrderToPos(order))
    });
    return response.json();
  }
}

// Webhook endpoint (pages/api/pos/webhook.ts):
// POST /api/pos/webhook
// POS sistemi bu endpoint'e durum güncellemeleri gönderebilir
```

### Konfigürasyon:
Yönetim Paneli → **POS / Kasa** sekmesinden ayarlanabilir:
- **POS Sağlayıcı**: Kullanılan kasa sistemi (ör: Hugin, Bixolon, Epson)
- **API URL**: POS sisteminin API adresi
- **API Key**: Kimlik doğrulama anahtarı
- **Şube ID**: Restoran şube tanımlayıcısı

### JSON Export:
Tüm siparişleri JSON olarak dışa aktarmak için:
- Yönetim Paneli → POS/Kasa → **"Siparişleri JSON Dışa Aktar"**

---

## 📦 Ürün Kategorileri

| Kategori | Alan | Emoji |
|----------|------|-------|
| Kahvaltı | Mutfak | 🍳 |
| Ana Yemekler | Mutfak | 🍽️ |
| Izgara | Mutfak | 🔥 |
| Burger | Mutfak | 🍔 |
| Pizza | Mutfak | 🍕 |
| Salatalar | Mutfak | 🥗 |
| Tatlılar | Mutfak | 🍮 |
| Sıcak İçecekler | Bar | ☕ |
| Soğuk İçecekler | Bar | 🥤 |

---

## 🔒 Güvenlik Notları

- Admin sayfaları NextAuth.js ile korunur
- Sipariş fiyatları **sunucu tarafında** hesaplanır (client manipülasyonuna karşı)
- Tablo ID ve ürün mevcudiyeti sipariş anında doğrulanır
- Zod ile tüm API girişleri validate edilir
- Rate limiting: Sipariş oluşturma endpoint'inde dakikada max 10 istek

---

## 🛠️ Geliştirme Notları

### Next.js API Routes Yapısı:
```
pages/api/
  orders/
    index.ts      → GET (listele) / POST (oluştur)
    [id].ts       → PATCH (güncelle) / DELETE (iptal)
  products/
    index.ts
    [id].ts
  tables/
    index.ts
    [id].ts
    [id]/qr.ts    → QR kod PNG oluştur
  admin/
    auth.ts
  pos/
    webhook.ts    → POS durum webhook'u
    export.ts     → JSON dışa aktarma
  kitchen/
    tickets.ts
  bar/
    tickets.ts
```

---

*Çınar Cafe Restoran — Dijital Sipariş Sistemi v1.0*
*Tüm hakları saklıdır.*
