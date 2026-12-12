<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@600;700;800&family=Source+Sans+3:wght@400;600;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="css/style.css">
<title>CyberShield – Check a message before you act</title>
</head>
<body>
<header class="site-header"><div class="wrap">
  <a class="brand" href="index.html"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M12 2l8 3v6c0 5-3.5 9-8 11-4.5-2-8-6-8-11V5l8-3z"/><path d="M8.5 12l2.5 2.5 4.5-5"/></svg>CyberShield</a>
  <nav aria-label="Main">
    <a href="index.html" aria-current="page">Check a message</a>
    <a href="evidence.html">Evidence locker</a>
    <a href="help.html">Get help</a>
  </nav>
</div></header>

<main class="wrap">
  <section class="hero">
    <h1>Check it before you click, reply or pay.</h1>
    <p class="lead">Paste a message, link or UPI request. CyberShield flags scam and harassment signs in seconds and tells you what to do next.</p>
  </section>

  <section class="panel" aria-labelledby="check-title">
    <h2 id="check-title">Paste the message</h2>
    <div class="field">
      <label for="msg">Message, link or number</label>
      <textarea id="msg" placeholder="Example: Your SBI account will be blocked today. Update KYC now: http://sbi-kyc.xyz/login"></textarea>
      <div class="hint">Nothing leaves your browser in this version.</div>
    </div>
    <div class="actions">
      <button class="btn" id="analyzeBtn" type="button">Check message</button>
      <button class="btn ghost" id="clearBtn" type="button">Clear</button>
      <button class="btn ghost" id="sampleBtn" type="button">Try a sample</button>
    </div>

    <div id="result" class="result" hidden aria-live="polite">
      <span class="badge" id="rType"></span>
      <h3 id="rTitle" style="margin-top:10px"></h3>
      <div class="meter"><span id="rBar"></span></div>
      <p id="rScore" class="hint"></p>
      <h3>Why we flagged it</h3>
      <ul id="rReasons"></ul>
      <h3>What to do now</h3>
      <ul id="rAdvice"></ul>
      <div class="actions">
        <button class="btn" id="saveBtn" type="button">Save as evidence</button>
        <a class="btn ghost" href="help.html">Where to report</a>
      </div>
    </div>
  </section>

  <h2 style="margin-top:48px">How CyberShield works</h2>
  <ol class="steps">
    <li><h3>Check</h3><p>Scan a suspicious message or link for scam and harassment signs.</p></li>
    <li><h3>Save</h3><p>Keep screenshots and text in the <a href="evidence.html">evidence locker</a> with time and a fingerprint.</p></li>
    <li><h3>Report</h3><p>See which helpline or portal fits your situation on the <a href="help.html">help page</a>.</p></li>
  </ol>
</main>

<footer class="site-footer"><div class="wrap">CyberShield is a guidance tool, not a legal service. In danger right now? Call 112.</div></footer>
<script src="js/analyzer.js"></script>
<script src="js/main.js"></script>
</body>
</html>