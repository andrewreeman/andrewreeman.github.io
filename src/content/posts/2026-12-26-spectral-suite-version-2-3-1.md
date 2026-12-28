---
title: "Spectral Suite version 2.3.1"
date: 2026-12-26T09:00:00+00:00
categories: [vst, fft, specrelease]
permalink: vst/fft/specrelease/2026/12/26/spectral-suite-version-2-3-1.html
version: "2.3.1"
---

<section>
<h1>Spectral Suite version 2.3.1 released</h1>
<p>Version 2.3.1 of the <a href="/spectralsuite">Spectral Suite</a> has now been released.</p>
<!--more-->

<p>This is a bug-fix release:</p>
<ul>
  <li>The plugins run on macOS 11 Big Sur and later again; 2.2.0 and 2.3.0 needed macOS 15</li>
  <li>Fixed Morph crashing when its graph is shown or changed, or when a project or preset is loaded after its window was closed</li>
  <li>Frequency Shift's Scale now works when Shift is set. Shift or Scale on their own sound exactly as before</li>
  <li>Fixed a crash when a plugin window was closed while it was checking for updates</li>
  <li>Fixed a possible crash or glitch when changing the FFT window type</li>
</ul>

<p>This version was tested on macOS 27, macOS 15 (Apple Silicon and Intel) and Windows. The macOS installer isn't signed by Apple, so the first time you open it macOS will block it. Go to System Settings → Privacy &amp; Security and choose "Open Anyway".</p>

<a href="https://github.com/andrewreeman/SpectralSuite/releases/tag/v2.3.1"><h4>Windows, Mac and Linux downloads here</h4></a>

</section>
