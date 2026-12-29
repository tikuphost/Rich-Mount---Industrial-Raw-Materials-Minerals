<?php
/**
 * RICHMOUNT MINERALS - Hostinger Web Installer
 * Production Domain: https://minerals.richexim.com/
 * PHP 8.1+ / MySQL 8.0+ One-Click Deployment Wizard
 */

declare(strict_types=1);

error_reporting(E_ALL);
ini_set('display_errors', '0');

$lockFile = __DIR__ . '/api/installed.lock';
$isLocked = file_exists($lockFile);

$step = $_GET['step'] ?? ($isLocked ? 'locked' : 'form');
$error = null;
$success = false;

// Pre-flight checks
$phpVersion = PHP_VERSION;
$phpOk = version_compare($phpVersion, '8.1.0', '>=');
$pdoOk = extension_loaded('pdo_mysql');
$apiWritable = is_writable(__DIR__ . '/api') || (!file_exists(__DIR__ . '/api/db_config.php') && is_writable(__DIR__));
$uploadsWritable = is_dir(__DIR__ . '/uploads') ? is_writable(__DIR__ . '/uploads') : is_writable(__DIR__);
$sqlFileExists = file_exists(__DIR__ . '/database.sql');

if ($_SERVER['REQUEST_METHOD'] === 'POST' && !$isLocked) {
    $dbHost     = trim($_POST['db_host'] ?? 'localhost');
    $dbPort     = (int)($_POST['db_port'] ?? 3306);
    $dbName     = trim($_POST['db_name'] ?? '');
    $dbUser     = trim($_POST['db_user'] ?? '');
    $dbPass     = (string)($_POST['db_pass'] ?? '');
    $adminUser  = trim($_POST['admin_user'] ?? '');
    $adminEmail = trim($_POST['admin_email'] ?? '');
    $adminPass  = (string)($_POST['admin_pass'] ?? '');
    $adminPass2 = (string)($_POST['admin_pass_confirm'] ?? '');
    $siteUrl    = trim($_POST['site_url'] ?? 'https://minerals.richexim.com');

    // Basic Validations
    if (empty($dbName) || empty($dbUser)) {
        $error = 'Database Name and Database Username are required.';
    } elseif (empty($adminUser) || strlen($adminUser) < 3) {
        $error = 'Administrator username must be at least 3 characters.';
    } elseif (empty($adminEmail) || !filter_var($adminEmail, FILTER_VALIDATE_EMAIL)) {
        $error = 'A valid administrator email address is required.';
    } elseif (strlen($adminPass) < 8) {
        $error = 'Administrator password must be at least 8 characters long.';
    } elseif ($adminPass !== $adminPass2) {
        $error = 'Administrator passwords do not match.';
    } elseif (!$sqlFileExists) {
        $error = 'database.sql file was not found in the root directory.';
    } else {
        // Attempt MySQL Connection
        try {
            $dsn = "mysql:host={$dbHost};port={$dbPort};dbname={$dbName};charset=utf8mb4";
            $pdo = new PDO($dsn, $dbUser, $dbPass, [
                PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
                PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
                PDO::ATTR_EMULATE_PREPARES => false,
                PDO::MYSQL_ATTR_INIT_COMMAND => "SET NAMES utf8mb4 COLLATE utf8mb4_unicode_ci"
            ]);

            // Read and execute database.sql
            $sqlContent = file_get_contents(__DIR__ . '/database.sql');
            if ($sqlContent === false || empty($sqlContent)) {
                throw new Exception('Unable to read database.sql schema file.');
            }

            // Strip standalone single-line SQL comments (-- ...) before splitting statements safely
            $lines = preg_split('/\r\n|\r|\n/', $sqlContent);
            $cleanLines = [];
            foreach ($lines as $line) {
                $trimmed = ltrim($line);
                if (str_starts_with($trimmed, '--')) {
                    continue;
                }
                $cleanLines[] = $line;
            }
            $cleanSql = implode("\n", $cleanLines);

            // Quote-aware semicolon splitter so semicolons inside JSON/HTML strings never break SQL execution
            $statements = [];
            $buffer = '';
            $inSingleQuote = false;
            $len = strlen($cleanSql);
            for ($i = 0; $i < $len; $i++) {
                $ch = $cleanSql[$i];
                if ($ch === "'" && ($i === 0 || $cleanSql[$i - 1] !== '\\')) {
                    if ($inSingleQuote && $i + 1 < $len && $cleanSql[$i + 1] === "'") {
                        $buffer .= "''";
                        $i++;
                        continue;
                    }
                    $inSingleQuote = !$inSingleQuote;
                    $buffer .= $ch;
                } elseif ($ch === ';' && !$inSingleQuote) {
                    $stmt = trim($buffer);
                    if ($stmt !== '') {
                        $statements[] = $stmt;
                    }
                    $buffer = '';
                } else {
                    $buffer .= $ch;
                }
            }
            if (trim($buffer) !== '') {
                $statements[] = trim($buffer);
            }

            foreach ($statements as $q) {
                $pdo->exec($q);
            }

            // Insert or Update the secure Administrator Account (avoiding unique email conflict with seeded admin)
            $adminHash = password_hash($adminPass, PASSWORD_BCRYPT, ['cost' => 12]);
            $stmtExisting = $pdo->prepare('SELECT id FROM admins WHERE username = ? OR email = ? LIMIT 1');
            $stmtExisting->execute([$adminUser, $adminEmail]);
            $existingAdmin = $stmtExisting->fetch();

            if ($existingAdmin) {
                $stmtUpdate = $pdo->prepare('
                    UPDATE admins
                    SET username = ?, email = ?, password_hash = ?, role = "admin"
                    WHERE id = ?
                ');
                $stmtUpdate->execute([$adminUser, $adminEmail, $adminHash, $existingAdmin['id']]);
            } else {
                $stmtInsert = $pdo->prepare('
                    INSERT INTO admins (username, email, password_hash, role, created_at)
                    VALUES (?, ?, ?, "admin", CURRENT_TIMESTAMP)
                ');
                $stmtInsert->execute([$adminUser, $adminEmail, $adminHash]);
            }

            // Update site URL in site_settings if provided
            if (!empty($siteUrl)) {
                $cleanUrl = preg_replace('#^https?://#', '', rtrim($siteUrl, '/'));
                $pdo->prepare('UPDATE site_settings SET website = ? WHERE id = 1')->execute([$cleanUrl]);
            }

            // Write api/db_config.php
            $configContent = "<?php\n/**\n * RICHMOUNT MINERALS - Database Configuration\n * Generated automatically by install.php on " . date('Y-m-d H:i:s') . "\n */\n\nreturn [\n    'db_host'    => " . var_export($dbHost, true) . ",\n    'db_port'    => " . $dbPort . ",\n    'db_name'    => " . var_export($dbName, true) . ",\n    'db_user'    => " . var_export($dbUser, true) . ",\n    'db_pass'    => " . var_export($dbPass, true) . ",\n    'db_charset' => 'utf8mb4',\n    'site_url'   => " . var_export(rtrim($siteUrl, '/'), true) . "\n];\n";

            file_put_contents(__DIR__ . '/api/db_config.php', $configContent);

            // Write api/installed.lock
            $lockContent = "Installation completed successfully on " . date('c') . "\nDomain: " . $siteUrl . "\nAdmin: " . $adminUser;
            file_put_contents($lockFile, $lockContent);

            $success = true;
            $step = 'done';

        } catch (Throwable $e) {
            $error = 'Installation Error: ' . $e->getMessage();
        }
    }
}
?>
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Installation Wizard - Rich-Mount Minerals & Allied Exporters</title>
  <link rel="icon" type="image/png" href="/assets/aistudio/Ornate_Golden_Baroque_Letter_R_6a88bb08.png">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Space+Grotesk:wght@600;700&display=swap" rel="stylesheet">
  <style>
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      font-family: 'Plus Jakarta Sans', -apple-system, sans-serif;
      background: #3A2B25;
      color: #3A2B25;
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 24px 16px;
    }
    .install-card {
      background: #ffffff;
      border-radius: 24px;
      max-width: 680px;
      width: 100%;
      box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.45);
      overflow: hidden;
      border: 1px solid #5D3D30;
    }
    .header {
      background: linear-gradient(135deg, #3A2B25 0%, #5D3D30 55%, #314832 100%);
      color: #ffffff;
      padding: 32px 32px 28px;
      border-bottom: 3px solid #C18A3D;
    }
    .badge {
      display: inline-block;
      background: rgba(193, 138, 61, 0.2);
      color: #E0B46A;
      font-size: 11px;
      font-weight: 800;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      padding: 4px 10px;
      border-radius: 9999px;
      border: 1px solid rgba(193, 138, 61, 0.45);
      margin-bottom: 12px;
    }
    .title {
      font-family: 'Space Grotesk', sans-serif;
      font-size: 24px;
      font-weight: 700;
      color: #ffffff;
      margin-bottom: 6px;
    }
    .subtitle {
      font-size: 13px;
      color: #F3EDE4;
      line-height: 1.5;
    }
    .body {
      padding: 32px;
    }
    .alert-error {
      background: #fef2f2;
      border: 1px solid #fecaca;
      color: #991b1b;
      padding: 14px 18px;
      border-radius: 12px;
      font-size: 13px;
      font-weight: 600;
      margin-bottom: 24px;
    }
    .alert-success {
      background: #FAF8F5;
      border: 1px solid #DFD2C0;
      color: #314832;
      padding: 20px;
      border-radius: 16px;
      margin-bottom: 24px;
      text-align: center;
    }
    .sys-checks {
      background: #FAF8F5;
      border: 1px solid #E4DACB;
      border-radius: 14px;
      padding: 16px;
      margin-bottom: 24px;
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(130px, 1fr));
      gap: 12px;
    }
    .check-item {
      display: flex;
      flex-direction: column;
      gap: 2px;
    }
    .check-label { font-size: 11px; color: #955D3F; font-weight: 600; text-transform: uppercase; }
    .check-val { font-size: 12px; font-weight: 700; display: flex; align-items: center; gap: 4px; }
    .check-ok { color: #314832; }
    .check-fail { color: #b91c1c; }
    .section-title {
      font-size: 14px;
      font-weight: 800;
      color: #3A2B25;
      text-transform: uppercase;
      letter-spacing: 0.05em;
      margin: 20px 0 12px;
      padding-bottom: 6px;
      border-bottom: 1px solid #E4DACB;
    }
    .form-grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 16px;
      margin-bottom: 16px;
    }
    .form-full { grid-column: span 2; }
    .field label {
      display: block;
      font-size: 12px;
      font-weight: 700;
      color: #5D3D30;
      margin-bottom: 6px;
    }
    .field input {
      width: 100%;
      padding: 10px 14px;
      border: 1.5px solid #DFD2C0;
      border-radius: 10px;
      font-size: 13px;
      font-family: inherit;
      color: #3A2B25;
      background: #FAF8F5;
      transition: all 0.2s;
    }
    .field input:focus {
      outline: none;
      border-color: #C18A3D;
      background: #ffffff;
      box-shadow: 0 0 0 3px rgba(193, 138, 61, 0.2);
    }
    .field small {
      display: block;
      font-size: 11px;
      color: #955D3F;
      margin-top: 4px;
    }
    .btn-submit {
      width: 100%;
      background: #314832;
      color: #ffffff;
      padding: 14px 24px;
      border: none;
      border-radius: 12px;
      font-size: 14px;
      font-weight: 700;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      margin-top: 24px;
      transition: background 0.2s, transform 0.1s;
    }
    .btn-submit:hover {
      background: #5D3D30;
    }
    .btn-submit:active {
      transform: scale(0.99);
    }
    .btn-portal {
      display: inline-block;
      background: #C18A3D;
      color: #241914;
      padding: 12px 28px;
      border-radius: 12px;
      font-size: 14px;
      font-weight: 700;
      text-decoration: none;
      margin-top: 16px;
    }
    .locked-notice {
      text-align: center;
      padding: 24px 12px;
    }
    .locked-icon {
      font-size: 48px;
      margin-bottom: 12px;
    }
  </style>
</head>
<body>

<div class="install-card">
  <div class="header">
    <div style="display:flex;align-items:center;gap:14px;margin-bottom:10px;">
      <img src="/assets/aistudio/Ornate_Golden_Baroque_Letter_R_6a88bb08.png" alt="Rich-Mount Logo" style="height:52px;width:auto;object-fit:contain;filter:drop-shadow(0 2px 6px rgba(0,0,0,0.45));">
      <div>
        <div class="badge" style="margin-bottom:6px;">Hostinger Deployment Wizard</div>
        <h1 class="title">Rich-Mount Minerals Production Setup</h1>
      </div>
    </div>
    <p class="subtitle">Deploying to <strong>https://minerals.richexim.com/</strong> with MySQL 8.0+ & PHP 8.1+</p>
  </div>

  <div class="body">
    <?php if ($isLocked && $step !== 'done'): ?>
      <div class="locked-notice">
        <div class="locked-icon">🔒</div>
        <h2 style="font-size: 20px; font-weight: 800; color: #3A2B25; margin-bottom: 8px;">Installer Locked</h2>
        <p style="font-size: 13px; color: #5D3D30; line-height: 1.6; max-width: 480px; margin: 0 auto 20px;">
          The installation wizard has been locked for security (lock file <code>api/installed.lock</code> exists). To re-run the installer, remove <code>api/installed.lock</code> via Hostinger File Manager.
        </p>
        <a href="/" class="btn-portal">Go to Rich-Mount Minerals Website &rarr;</a>
      </div>

    <?php elseif ($step === 'done' || $success): ?>
      <div class="alert-success">
        <div style="font-size: 40px; margin-bottom: 8px;">🎉</div>
        <h2 style="font-size: 20px; font-weight: 800; color: #314832; margin-bottom: 8px;">Installation Complete!</h2>
        <p style="font-size: 13px; color: #5D3D30; line-height: 1.5; margin-bottom: 16px;">
          MySQL tables created, production minerals catalog seeded, configuration written to <code>api/db_config.php</code>, and <code>api/installed.lock</code> generated.
        </p>
        <a href="/" class="btn-portal">Launch minerals.richexim.com &rarr;</a>
      </div>

    <?php else: ?>
      <?php if ($error): ?>
        <div class="alert-error">
          &times; <?php echo htmlspecialchars($error); ?>
        </div>
      <?php endif; ?>

      <!-- Pre-flight checks bar -->
      <div class="sys-checks">
        <div class="check-item">
          <span class="check-label">PHP Version</span>
          <span class="check-val <?php echo $phpOk ? 'check-ok' : 'check-fail'; ?>">
            <?php echo $phpOk ? '✓ ' : '✗ '; ?>PHP <?php echo PHP_VERSION; ?>
          </span>
        </div>
        <div class="check-item">
          <span class="check-label">PDO MySQL</span>
          <span class="check-val <?php echo $pdoOk ? 'check-ok' : 'check-fail'; ?>">
            <?php echo $pdoOk ? '✓ Installed' : '✗ Missing'; ?>
          </span>
        </div>
        <div class="check-item">
          <span class="check-label">database.sql</span>
          <span class="check-val <?php echo $sqlFileExists ? 'check-ok' : 'check-fail'; ?>">
            <?php echo $sqlFileExists ? '✓ Ready' : '✗ Missing'; ?>
          </span>
        </div>
        <div class="check-item">
          <span class="check-label">Directory Writable</span>
          <span class="check-val <?php echo $apiWritable ? 'check-ok' : 'check-fail'; ?>">
            <?php echo $apiWritable ? '✓ Writable' : '✗ Check chmod'; ?>
          </span>
        </div>
      </div>

      <form method="POST" action="install.php">
        <div class="section-title">1. Hostinger MySQL Database Credentials</div>
        <div class="form-grid">
          <div class="field">
            <label for="db_host">Database Host</label>
            <input type="text" id="db_host" name="db_host" value="<?php echo htmlspecialchars($_POST['db_host'] ?? 'localhost'); ?>" required>
            <small>Usually <code>localhost</code> on Hostinger</small>
          </div>
          <div class="field">
            <label for="db_port">Port</label>
            <input type="number" id="db_port" name="db_port" value="<?php echo htmlspecialchars((string)($_POST['db_port'] ?? 3306)); ?>" required>
            <small>Default: 3306</small>
          </div>
          <div class="field">
            <label for="db_name">Database Name *</label>
            <input type="text" id="db_name" name="db_name" placeholder="e.g. u123456789_minerals" value="<?php echo htmlspecialchars($_POST['db_name'] ?? ''); ?>" required>
            <small>Created in Hostinger &rarr; Databases</small>
          </div>
          <div class="field">
            <label for="db_user">Database Username *</label>
            <input type="text" id="db_user" name="db_user" placeholder="e.g. u123456789_minerals_user" value="<?php echo htmlspecialchars($_POST['db_user'] ?? ''); ?>" required>
            <small>User with full privileges</small>
          </div>
          <div class="field form-full">
            <label for="db_pass">Database Password *</label>
            <input type="password" id="db_pass" name="db_pass" placeholder="Database password set in Hostinger cPanel" required>
          </div>
        </div>

        <div class="section-title">2. Administrator Portal Account</div>
        <div class="form-grid">
          <div class="field">
            <label for="admin_user">Admin Username *</label>
            <input type="text" id="admin_user" name="admin_user" placeholder="e.g. richmount_admin" value="<?php echo htmlspecialchars($_POST['admin_user'] ?? 'richmount_admin'); ?>" required>
          </div>
          <div class="field">
            <label for="admin_email">Admin Email *</label>
            <input type="email" id="admin_email" name="admin_email" placeholder="e.g. info@richexim.com" value="<?php echo htmlspecialchars($_POST['admin_email'] ?? 'info@richexim.com'); ?>" required>
          </div>
          <div class="field">
            <label for="admin_pass">Admin Password * (min 8 chars)</label>
            <input type="password" id="admin_pass" name="admin_pass" required minlength="8" placeholder="Create strong password">
          </div>
          <div class="field">
            <label for="admin_pass_confirm">Confirm Admin Password *</label>
            <input type="password" id="admin_pass_confirm" name="admin_pass_confirm" required minlength="8" placeholder="Repeat password">
          </div>
        </div>

        <div class="section-title">3. Production URL</div>
        <div class="field">
          <label for="site_url">Website Production URL</label>
          <input type="url" id="site_url" name="site_url" value="https://minerals.richexim.com" required>
          <small>Production Domain: <code>https://minerals.richexim.com</code></small>
        </div>

        <button type="submit" class="btn-submit">
          <span>Test Connection, Import Database & Install</span> &rarr;
        </button>
      </form>
    <?php endif; ?>
  </div>
</div>

</body>
</html>
