# HRD Dashboard - Polizei Personalverwaltungssystem

Eine moderne Webanwendung für die Verwaltung von Personal in fiktiven Polizei-/Behördensystemen.

## 🚀 Features

- **🔐 JWT-Authentifizierung** mit Rollenbasiertem Zugriff
- **👥 Mitarbeiterverwaltung** mit Such- und Filterfunktionen
- **📝 Prüfungssystem** mit automatischer Bewertung
- **📊 Modernes Dashboard** mit Echtzeit-Statistiken
- **🎨 Dark UI Design** mit Gold-Akzenten und Glassmorphismus
- **📱 Responsive Design** für alle Geräte
- **🔍 Live-Suche** und Filter
- **📋 Änderungsprotokoll** (Logging)
- **☁️ Cloud-Ready** für einfaches Hosting

## 🛠️ Tech Stack

- **Frontend**: Next.js 14, React 18, TypeScript
- **Styling**: TailwindCSS mit Dark Theme
- **Backend**: Next.js API Routes
- **Datenbank**: PostgreSQL mit Prisma ORM
- **Auth**: JWT mit bcrypt
- **UI Components**: Eigene Komponenten + Lucide Icons

## 🌐 Easy Hosting - Schnellstart

### Methode 1: Vercel (Empfohlen)
1. Repository auf GitHub pushen
2. Mit Vercel verbinden
3. Automatisches Deployment - fertig! 🎉

### Methode 2: Docker
```bash
docker compose up app
```
Startet PostgreSQL und die App, legt das Schema an und fügt Beispieldaten ein.

### Methode 3: Lokal
```bash
cp .env.example .env   # DATABASE_URL auf eine PostgreSQL-Datenbank setzen
npm install
npm run setup
npm run dev
```
Lokale PostgreSQL-Datenbank z. B. per `docker compose up -d db` mit
`DATABASE_URL="postgresql://postgres:postgres@localhost:5432/hrd"`.

## 📦 Detaillierte Installation

### 1. Repository klonen
```bash
git clone <repository-url>
cd hrd-dashboard
```

### 2. Abhängigkeiten installieren
```bash
npm install
```

### 3. Automatisches Setup
```bash
npm run setup
```
Dieser Befehl:
- Generiert Prisma Client
- Erstellt das Datenbankschema in PostgreSQL
- Fügt Beispieldaten ein

### 4. Anwendung starten
```bash
npm run dev
```

Die Anwendung ist nun unter `http://localhost:3000` verfügbar.

## 🔑 Test-Zugangsdaten

Nach dem Seeding sind folgende Konten verfügbar:

### Admin (Level 100)
- **E-Mail**: admin@hrd.de
- **Passwort**: admin123
- **Rechte**: Vollzugriff auf alle Funktionen

### HRD Leitung
- **E-Mail**: hrd@hrd.de
- **Passwort**: hrd123
- **Rechte**: Mitarbeiterverwaltung, Prüfungen

### Mitarbeiter
- **E-Mail**: max.mustermann@polizei.de
- **Passwort**: password123
- **Rechte**: Prüfungen ablegen, eigene Daten einsehen

## 📁 Projektstruktur

```
hrd-dashboard/
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── api/               # API Routes
│   │   ├── dashboard/          # Dashboard Seiten
│   │   ├── login/             # Login Seite
│   │   ├── globals.css        # Globale Styles
│   │   └── layout.tsx         # Root Layout
│   ├── components/
│   │   ├── ui/                # UI Components
│   │   └── dashboard/         # Dashboard Components
│   └── lib/
│       ├── auth.ts            # Authentifizierung
│       ├── prisma.ts          # Prisma Client
│       └── utils.ts          # Hilfsfunktionen
├── prisma/
│   ├── schema.prisma         # Datenbank-Schema
│   └── seed.ts              # Beispieldaten
└── public/                   # Statische Dateien
```

## 🎯 Hauptfunktionen

### Dashboard
- Übersicht über Mitarbeiterstatistiken
- Letzte Aktivitäten im System
- Schnellaktionen für häufig genutzte Features

### Mitarbeiterverwaltung
- **Mitarbeiterliste**: Suchen, Filtern, alle Mitarbeiter anzeigen
- **Personalakte**: Detaillierte Ansicht mit Tabs (Personal, Verlauf, Events, Freigaben)
- **Status-Management**: Einstellen, Kündigen, Suspendieren
- **Rang- & Abteilungsänderungen**

### Prüfungssystem
- **Admin/HRD**: Prüfungen erstellen, bearbeiten, Links generieren
- **Mitarbeiter**: Prüfungen über Link ablegen
- **Automatische Bewertung**: Multiple Choice wird sofort bewertet
- **Freitext**: Optionale manuelle Bewertung durch Admin

### Rollen & Berechtigungen
- **Admin**: Vollzugriff (Level 100)
- **HRD**: Mitarbeiterverwaltung, Prüfungen
- **Mitarbeiter**: Eigene Daten, Prüfungen ablegen

## 🎨 Design-System

### Farbschema
- **Hintergrund**: Dunkelgrau Gradient
- **Akzente**: Gold/Gelb für primäre Elemente
- **Karten**: Glassmorphismus mit Blur-Effekt
- **Text**: Weiß/Grau für gute Lesbarkeit

### UI-Prinzipien
- Runde Buttons und weiche Schatten
- Hover-Effekte mit sanften Übergängen
- Responsive Grid-Layouts
- Konsistente Abstände und Typografie

## 🔧 Entwicklung

### Nützliche Befehle
```bash
# Entwicklung starten
npm run dev

# Build für Produktion
npm run build

# Linting
npm run lint

# Datenbank Studio öffnen
npm run db:studio

# Datenbank zurücksetzen und neu befüllen
npx prisma db push --force-reset
npm run db:seed
```

### Code-Struktur
- TypeScript für Typsicherheit
- ESLint für Code-Qualität
- Prisma für type-safe Datenbankzugriffe
- Komponenten-basierte Architektur

## 🚀 Easy Cloud Deployment

### 🌟 Vercel (1-Click Deployment)
1. Repository auf GitHub pushen
2. [Vercel Import](https://vercel.com/import) - Repository auswählen
3. Umgebungsvariablen `DATABASE_URL` (PostgreSQL) und `JWT_SECRET` setzen
4. **Fertig!** 🎉

### 🐳 Docker Deployment
```bash
docker compose up app
```

### 📱 Andere Hosting-Plattformen
Die App funktioniert auf allen Plattformen mit Node.js 20+:
- Netlify
- Railway
- Render
- DigitalOcean App Platform
- AWS Amplify

**Wichtig**: Eine PostgreSQL-Datenbank (`DATABASE_URL`) und `JWT_SECRET` werden benötigt.

## 🤝 Mitwirken

1. Fork des Repositories
2. Feature Branch erstellen (`git checkout -b feature/amazing-feature`)
3. Changes committen (`git commit -m 'Add amazing feature'`)
4. Pushen (`git push origin feature/amazing-feature`)
5. Pull Request erstellen

## 📝 Lizenz

Dieses Projekt steht unter der MIT Lizenz.

## 🆘 Support

Bei Fragen oder Problemen:
- GitHub Issues erstellen
- E-Mail: support@hrd-dashboard.de
- Discord: [HRD Dashboard Community]

---

**HRD Dashboard** - Moderne Personalverwaltung für Behörden 🚔
