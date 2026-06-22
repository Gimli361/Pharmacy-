# Pharmacy Barcode Lookup System

> **[English](#english) | [Türkçe](#türkçe)**

---

<a name="english"></a>
# 🇬🇧 English

## What Is This Project?

A full-stack pharmacy medicine barcode lookup application. Pharmacists scan or manually enter a medicine barcode (GUID format) and instantly see the drug name and price. The system also tracks whether a barcode has been scanned before, preventing duplicate scans.

---

## Features

- JWT-based user authentication
- Barcode lookup with instant drug name & price display
- Duplicate scan detection (each barcode can only be scanned once)
- Fully containerized with Docker Compose
- Production-ready build pipeline (React → Nginx, .NET → Alpine)

---

## Technologies Used & Learned

### Backend
| Technology | Purpose |
|---|---|
| **ASP.NET Core 9.0** | REST API framework |
| **Entity Framework Core** | ORM — database queries without raw SQL |
| **SQL Server 2022** | Relational database |
| **JWT Authentication** | Stateless, token-based login |
| **Docker (multi-stage build)** | Build and run the app in an isolated container |

### Frontend
| Technology | Purpose |
|---|---|
| **React 19** | Component-based UI |
| **Tailwind CSS** | Utility-first styling |
| **Nginx** | Serve the built React app in production |
| **Fetch API** | HTTP requests to the backend |

### Infrastructure
| Technology | Purpose |
|---|---|
| **Docker Compose** | Orchestrate backend + frontend + database containers |
| **Docker multi-stage builds** | Separate build and runtime environments to keep images small |

---

## Architecture

```
┌─────────────────────────────────────────────┐
│              Docker Compose                 │
│                                             │
│  ┌──────────────┐    ┌──────────────────┐   │
│  │   Frontend   │    │    Backend API   │   │
│  │  React 19    │───▶│  ASP.NET Core 9  │   │
│  │  + Nginx     │    │  Port: 5152      │   │
│  │  Port: 3000  │    └────────┬─────────┘   │
│  └──────────────┘             │             │
│                               ▼             │
│                    ┌──────────────────┐     │
│                    │   SQL Server     │     │
│                    │  (host machine)  │     │
│                    │  Port: 1434      │     │
│                    └──────────────────┘     │
└─────────────────────────────────────────────┘
```

---

## Database Schema

```
┌──────────────────────┐         ┌───────────────────────────┐
│         Drug         │         │        DRUGBARCODE         │
├──────────────────────┤         ├───────────────────────────┤
│ Id       INT (PK)    │◄──────  │ Id        INT (PK)        │
│ DrugName VARCHAR(30) │   1:N   │ DrugId    INT (FK)        │
│ PRICE    FLOAT       │         │ Barcode   UNIQUEIDENTIFIER │
└──────────────────────┘         │ Status    INT             │
                                 └───────────────────────────┘
```

### Table Explanations

**Drug** — Master table of medicines.
- `Id`: Auto-incremented primary key.
- `DrugName`: Medicine name, max 30 characters.
- `PRICE`: Medicine price.

**DRUGBARCODE** — Each physical box of medicine has its own unique barcode.
- `Barcode`: A `UNIQUEIDENTIFIER` (GUID) — globally unique, collision-resistant.
- `Status`: `0` = not yet scanned, `1` = already scanned.
- `DrugId`: Foreign key linking the barcode to its medicine.

### Relationship

One drug can have **many barcodes** (one-to-many). In a real pharmacy, thousands of boxes of the same medicine are stocked, each with a unique barcode printed on it.

---

## The Impact of Indexing on Large Datasets

The core query in this system is:

```sql
SELECT * FROM DRUGBARCODE
WHERE Barcode = '...'
```

### Without an Index

SQL Server performs a **full table scan** — it reads every single row until it finds the matching barcode.

```
10,000 rows  →  ~10,000 reads
1,000,000 rows  →  ~1,000,000 reads   ← very slow
```

This is O(n) complexity. As the table grows, the query slows down linearly.

### With an Index on the `Barcode` Column

```sql
CREATE INDEX IX_DRUGBARCODE_Barcode ON DRUGBARCODE (Barcode);
```

SQL Server builds a **B-Tree structure** sorted by barcode value. Now it can binary-search directly to the matching row.

```
10,000 rows  →  ~14 reads   (log₂ 10,000)
1,000,000 rows  →  ~20 reads  (log₂ 1,000,000)  ← still fast
```

This is O(log n) complexity. Even with millions of rows, the query remains fast.

### Real-World Context

A large pharmacy chain might have:
- 50,000 unique medicines
- 5,000,000+ barcode entries (multiple boxes per medicine, years of history)

Without an index, every scan would cause a full scan of 5 million rows. With an index, the same query resolves in under 1ms regardless of table size.

> **Note:** SQL Server automatically creates an index on primary keys (`Id`). To also index `Barcode` for fast lookups, add the index above to your migration or database setup script.

---

## API Endpoints

| Method | URL | Description |
|---|---|---|
| `POST` | `/api/auth/login` | Authenticate and receive JWT token |
| `GET` | `/api/drug/{barcode}` | Lookup drug by barcode GUID |

---

## Setup & Running

### Prerequisites
- Docker Desktop installed and running
- SQL Server accessible (local or remote)

### 1. Clone the repository

```bash
git clone <repo-url>
cd Pharmacy
```

### 2. Configure the database connection

Edit `docker-compose.yml` and set your SQL Server connection in the backend environment:

```yaml
environment:
  - ConnectionStrings__Default=Server=host.docker.internal,1434;Database=PHARMACY;User Id=sa;Password=YOUR_PASSWORD;TrustServerCertificate=True;
```

> **Important:** Use `host.docker.internal,PORT` (with a comma and port number) instead of `SERVER\INSTANCENAME`. Named instance resolution requires UDP which Docker Desktop on Windows does not forward reliably.

### 3. Build and run

```bash
docker-compose up --build
```

### 4. Access the application

| Service | URL |
|---|---|
| Frontend | http://localhost:3000 |
| Backend API | http://localhost:5152 |

### Default Credentials
```
Username: user1
Password: 31221300
```

---

<a name="türkçe"></a>
# 🇹🇷 Türkçe

## Bu Proje Ne?

Tam yığın (full-stack) bir eczane ilaç barkod sorgulama uygulaması. Eczacılar bir ilacın barkodunu (GUID formatında) tarayarak veya elle girerek ilaç adını ve fiyatını anında görüntüler. Sistem aynı zamanda barkodun daha önce okutulup okutulmadığını takip eder, böylece mükerrer okutmalar engellenir.

---

## Özellikler

- JWT tabanlı kullanıcı kimlik doğrulama
- Barkod ile anlık ilaç adı ve fiyat sorgulama
- Mükerrer okutma tespiti (her barkod yalnızca bir kez okutulabilir)
- Docker Compose ile tam konteynerleştirme
- Üretime hazır derleme süreci (React → Nginx, .NET → Alpine)

---

## Kullanılan ve Öğrenilen Teknolojiler

### Backend
| Teknoloji | Amaç |
|---|---|
| **ASP.NET Core 9.0** | REST API framework'ü |
| **Entity Framework Core** | ORM — ham SQL yazmadan veritabanı sorguları |
| **SQL Server 2022** | İlişkisel veritabanı |
| **JWT Authentication** | Durumsuz, token tabanlı oturum açma |
| **Docker (çok aşamalı build)** | Uygulamayı izole bir container'da derle ve çalıştır |

### Frontend
| Teknoloji | Amaç |
|---|---|
| **React 19** | Bileşen tabanlı kullanıcı arayüzü |
| **Tailwind CSS** | Utility-first CSS sistemi |
| **Nginx** | Derlenmiş React uygulamasını üretimde sun |
| **Fetch API** | Backend'e HTTP istekleri |

### Altyapı
| Teknoloji | Amaç |
|---|---|
| **Docker Compose** | Backend + frontend + veritabanı container'larını yönet |
| **Docker çok aşamalı build** | Derleme ve çalışma ortamlarını ayırarak image boyutunu küçült |

---

## Mimari

```
┌─────────────────────────────────────────────┐
│              Docker Compose                 │
│                                             │
│  ┌──────────────┐    ┌──────────────────┐   │
│  │   Frontend   │    │    Backend API   │   │
│  │  React 19    │───▶│  ASP.NET Core 9  │   │
│  │  + Nginx     │    │  Port: 5152      │   │
│  │  Port: 3000  │    └────────┬─────────┘   │
│  └──────────────┘             │             │
│                               ▼             │
│                    ┌──────────────────┐     │
│                    │   SQL Server     │     │
│                    │  (host makine)   │     │
│                    │  Port: 1434      │     │
│                    └──────────────────┘     │
└─────────────────────────────────────────────┘
```

---

## Veritabanı Şeması

```
┌──────────────────────┐         ┌───────────────────────────┐
│         Drug         │         │        DRUGBARCODE         │
├──────────────────────┤         ├───────────────────────────┤
│ Id       INT (PK)    │◄──────  │ Id        INT (PK)        │
│ DrugName VARCHAR(30) │   1:N   │ DrugId    INT (FK)        │
│ PRICE    FLOAT       │         │ Barcode   UNIQUEIDENTIFIER │
└──────────────────────┘         │ Status    INT             │
                                 └───────────────────────────┘
```

### Tablo Açıklamaları

**Drug** — İlaçların ana tablosu.
- `Id`: Otomatik artan birincil anahtar.
- `DrugName`: İlaç adı, maksimum 30 karakter.
- `PRICE`: İlaç fiyatı.

**DRUGBARCODE** — Her fiziksel ilaç kutusu kendine özgü bir barkoda sahiptir.
- `Barcode`: `UNIQUEIDENTIFIER` (GUID) — evrensel olarak benzersiz, çakışma riski neredeyse sıfır.
- `Status`: `0` = henüz okutulmadı, `1` = daha önce okutuldu.
- `DrugId`: Barkodu ilacıyla ilişkilendiren yabancı anahtar.

### İlişki

Bir ilacın **çok sayıda barkodu** olabilir (bire-çok ilişki). Gerçek bir eczanede aynı ilacın binlerce kutusu stokta bulunur ve her kutunun üzerinde farklı bir barkod basılıdır.

---

## Index'in Büyük Verilerdeki Etkisi

Bu sistemin temel sorgusu şudur:

```sql
SELECT * FROM DRUGBARCODE
WHERE Barcode = '...'
```

### Index Olmadan

SQL Server **tam tablo taraması** yapar — eşleşen barkodu bulana kadar tablodaki her satırı tek tek okur.

```
10.000 satır    →  ~10.000 okuma
1.000.000 satır →  ~1.000.000 okuma   ← çok yavaş
```

Bu O(n) karmaşıklığıdır. Tablo büyüdükçe sorgu süresi doğrusal olarak artar.

### `Barcode` Kolonunda Index Varken

```sql
CREATE INDEX IX_DRUGBARCODE_Barcode ON DRUGBARCODE (Barcode);
```

SQL Server barkod değerlerine göre sıralanmış bir **B-Tree (ikili ağaç) yapısı** oluşturur. Artık eşleşen satıra doğrudan ikili arama ile ulaşabilir.

```
10.000 satır    →  ~14 okuma   (log₂ 10.000)
1.000.000 satır →  ~20 okuma   (log₂ 1.000.000)  ← hâlâ hızlı
```

Bu O(log n) karmaşıklığıdır. Milyonlarca satır olsa bile sorgu hızı neredeyse sabit kalır.

### Gerçek Dünya Bağlamı

Büyük bir eczane zincirinde:
- 50.000 farklı ilaç
- 5.000.000+ barkod kaydı (her ilaç için birden fazla kutu, yıllık stok geçmişi)

olabilir. Index olmadan her barkod okutması 5 milyon satırın taranmasına yol açar. Index ile aynı sorgu, tablo boyutundan bağımsız olarak 1ms'nin altında tamamlanır.

> **Not:** SQL Server birincil anahtarlar (`Id`) üzerinde otomatik olarak index oluşturur. `Barcode` kolonunu da hızlı arama için indexlemek için yukarıdaki SQL'i migration veya veritabanı kurulum scriptine ekleyebilirsin.

---

## API Uç Noktaları

| Method | URL | Açıklama |
|---|---|---|
| `POST` | `/api/auth/login` | Kimlik doğrulama ve JWT token alma |
| `GET` | `/api/drug/{barcode}` | Barkod GUID ile ilaç sorgulama |

---

## Kurulum ve Çalıştırma

### Gereksinimler
- Docker Desktop kurulu ve çalışır durumda
- Erişilebilir bir SQL Server (yerel veya uzak)

### 1. Repoyu klonla

```bash
git clone <repo-url>
cd Pharmacy
```

### 2. Veritabanı bağlantısını yapılandır

`docker-compose.yml` dosyasını aç, backend environment bölümündeki bağlantı bilgilerini güncelle:

```yaml
environment:
  - ConnectionStrings__Default=Server=host.docker.internal,1434;Database=PHARMACY;User Id=sa;Password=SIFREN;TrustServerCertificate=True;
```

> **Önemli:** `SUNUCU\INSTANCENAME` formatı yerine `host.docker.internal,PORT` (virgüllü port numarası) kullan. Named instance çözümlemesi UDP gerektirir; Docker Desktop Windows'ta UDP trafiğini host'a güvenilir biçimde iletmez.

### 3. Build al ve çalıştır

```bash
docker-compose up --build
```

### 4. Uygulamaya eriş

| Servis | URL |
|---|---|
| Frontend | http://localhost:3000 |
| Backend API | http://localhost:5152 |

### Varsayılan Giriş Bilgileri
```
Kullanıcı adı: user1
Şifre: 31221300
```
