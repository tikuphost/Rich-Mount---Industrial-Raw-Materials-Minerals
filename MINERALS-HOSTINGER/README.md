# RICHMOUNT MINERALS - Hostinger Production Deployment Package

**Production Domain:** `https://minerals.richexim.com/`  
**Target Environment:** Hostinger Shared Business Hosting (PHP 8.1+, MySQL 8.0+, Apache)

---

## Package Overview

This directory contains the production-ready build of the **Rich-Mount Metallic & Allied Exporters** website (`minerals.richexim.com`).

```
MINERALS-HOSTINGER/
├── public_html/
│   ├── .htaccess                   # Apache HTTPS, SPA routing & security headers
│   ├── index.html                  # Compiled production HTML referencing hashed assets
│   ├── install.php                 # Web-based 1-click deployment & installer wizard
│   ├── database.sql                # Complete MySQL schema & initial seed data
│   ├── assets/                     # Fingerprinted production CSS and JS assets
│   │   ├── index-[hash].css
│   │   └── index-[hash].js
│   ├── api/                        # PHP 8.1+ REST API endpoints
│   │   ├── .htaccess               # Protects db_config.php and lock files
│   │   ├── db.php                  # PDO database connection handler & response helpers
│   │   ├── db_config.example.php   # Configuration template
│   │   ├── auth.php                # Session authentication, login, logout, CSRF protection
│   │   ├── content.php             # CMS for products, blogs, settings, logo
│   │   ├── enquiries.php           # RFQ submission & commercial log
│   │   ├── media.php               # Secure logo & image upload service
│   │   ├── search.php              # Full database search engine
│   │   └── health.php              # Real environment & MySQL health check
│   └── uploads/                    # User uploaded logos & images
│       └── .htaccess               # Disables PHP script execution in uploads
└── database.sql                    # Standalone SQL copy for direct phpMyAdmin import
```

---

## 3-Minute Deployment on Hostinger

### Option A: Using the Web Installer (Recommended)

1. **Create MySQL Database in Hostinger:**
   - Go to **Hostinger hPanel &rarr; Databases &rarr; MySQL Databases**.
   - Create a database (e.g. `u123456789_minerals`) and user with full privileges. Note down the database name, username, and password.

2. **Upload Files to Hostinger:**
   - Open **Hostinger File Manager** for `minerals.richexim.com`.
   - Navigate to `/public_html/`.
   - Upload all files and folders from inside `MINERALS-HOSTINGER/public_html/` directly into your web root (`/public_html/`).

3. **Run the Web Installer:**
   - In your browser, open:
     ```
     https://minerals.richexim.com/install.php
     ```
   - Enter your MySQL Database Host (`localhost`), Database Name, Database Username, and Database Password.
   - Choose your Administrator username (e.g. `richmount_admin`), corporate email (`info@richexim.com`), and a secure password.
   - Click **Test Connection, Import Database & Install**.
   - The installer will automatically:
     - Verify database connection.
     - Execute `database.sql` creating all 7 required tables and seeding the catalog.
     - Hash your administrator password using bcrypt.
     - Write `api/db_config.php`.
     - Create `api/installed.lock` to prevent unauthorized reinstallation.

4. **Done!**
   - Your website is now live at `https://minerals.richexim.com/` with MySQL as the single source of truth.

---

### Option B: Manual phpMyAdmin Import

If you prefer to configure the database manually:

1. In **Hostinger hPanel &rarr; Databases &rarr; phpMyAdmin**, select your database.
2. Click **Import**, select `database.sql`, and click **Go**.
3. In File Manager, copy `api/db_config.example.php` to `api/db_config.php` and enter your database credentials:
   ```php
   return [
       'db_host'    => 'localhost',
       'db_port'    => 3306,
       'db_name'    => 'your_db_name',
       'db_user'    => 'your_db_user',
       'db_pass'    => 'your_db_password',
       'db_charset' => 'utf8mb4',
       'site_url'   => 'https://minerals.richexim.com'
   ];
   ```
4. Create an empty file at `api/installed.lock`.
5. Remove or rename `install.php`.

---

## Production Health Verification

Verify your live server at any time by calling:
```
https://minerals.richexim.com/api/health.php
```

It performs live checks on:
- PHP version (&ge; 8.1)
- PDO MySQL extension
- Database connectivity
- Presence of all required tables
- Uploads directory writability
- Installation lock status
